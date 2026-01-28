import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import Decimal from 'decimal.js';
import {
  AssetTransactions,
  TransactionType,
} from 'src/database/entities/asset-transactions.entity';
import { Users } from 'src/database/entities/users.entity';
import { DataSource, Repository } from 'typeorm';
import { AddAssetDto } from './dto/add-asset.dto';
import { EditAssetDto } from './dto/edit-asset.dto';
import { AssetService } from './services/asset.service';

export interface HoldingItem {
  symbol: string;
  name: string;
  logoUrl: string;
  quantity: number;
  priceOnPurchase: number;
  currentPrice: number;
  currentValue: number;
  profitAndLoss: number;
  profitAndLossPercentage: number;
  portfolioPercentage: number;
}

@Injectable()
export class PortfolioService {
  constructor(
    @InjectRepository(Users) private readonly usersRepository: Repository<Users>,
    @InjectRepository(AssetTransactions)
    private readonly assetTransactionsRepository: Repository<AssetTransactions>,
    private readonly dataSource: DataSource,
    private readonly assetService: AssetService,
  ) {}

  async getPortfolio(userId: number) {
    // Find existing user
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: {
        asset_transactions: true,
      },
      select: {
        id: true,
        username: true,
        asset_transactions: {
          id: true,
          symbol: true,
          quantity: true,
          price_on_purchase: true,
          transaction_type: true,
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const holdingsMap = await this.aggregateBySymbol(user.asset_transactions);

    const assets = await this.assetService.getAssets();
    const assetsMap = new Map(assets.map((asset) => [asset.symbol, asset]));

    const holdings: HoldingItem[] = [];

    for (const [symbol, holding] of holdingsMap) {
      const asset = assetsMap.get(symbol);
      if (!asset) continue; // Skip

      const currentValue = holding.totalQuantity.mul(asset.currentPrice);
      const profitAndLoss = currentValue.sub(holding.totalCost);

      holdings.push({
        symbol,
        name: asset.name,
        logoUrl: asset.logoUrl,
        quantity: holding.totalQuantity.toNumber(),
        currentPrice: asset.currentPrice,
        priceOnPurchase: holding.averagePrice.toNumber(),
        currentValue: currentValue.toNumber(),
        profitAndLoss: profitAndLoss.toNumber(),
        profitAndLossPercentage: profitAndLoss.div(holding.totalCost).mul(100).toNumber(),
        portfolioPercentage: 0,
      });
    }

    const totalBalance = holdings.reduce(
      (acc, curr) => acc.plus(curr.currentValue),
      new Decimal(0),
    );

    // Calculate portfolio percentage
    for (const holding of holdings) {
      holding.portfolioPercentage = new Decimal(holding.currentValue)
        .div(totalBalance)
        .mul(100)
        .toNumber();
    }

    const totalHoldings = holdings.length;
    const totalProfitAndLoss = holdings.reduce(
      (acc, curr) => acc.plus(curr.profitAndLoss),
      new Decimal(0),
    );
    const totalProfitAndLossPercentage = totalProfitAndLoss.div(totalBalance).mul(100).toNumber();

    return {
      holdings,
      summary: {
        totalBalance,
        totalHoldings,
        totalProfitAndLoss,
        totalProfitAndLossPercentage,
      },
    };
  }

  // Calculate total quantity and total cost by symbol
  async aggregateBySymbol(transactions: AssetTransactions[]) {
    const map = new Map<
      string,
      { totalQuantity: Decimal; totalCost: Decimal; averagePrice: Decimal }
    >();

    for (const tx of transactions) {
      const quantity = new Decimal(tx.quantity);
      const price = new Decimal(tx.price_on_purchase);

      if (!map.has(tx.symbol)) {
        map.set(tx.symbol, {
          totalQuantity: new Decimal(0),
          totalCost: new Decimal(0),
          averagePrice: new Decimal(0),
        });
      }

      const entry = map.get(tx.symbol);

      switch (tx.transaction_type) {
        case TransactionType.BUY:
          entry.totalQuantity = entry.totalQuantity.plus(quantity);
          entry.totalCost = entry.totalCost.plus(quantity.mul(price));
          break;

        case TransactionType.ADJUSTMENT:
          entry.totalQuantity = entry.totalQuantity.minus(quantity);
          entry.totalCost = entry.totalCost.minus(quantity.mul(price));
          break;
      }

      //Weighted average calculation
      if (entry.totalQuantity.gt(0)) {
        entry.averagePrice = entry.totalCost.div(entry.totalQuantity);
      } else {
        entry.averagePrice = new Decimal(0);
      }
    }

    return map;
  }

  async addAssetToPortfolio(addAssetDto: AddAssetDto, userId: number) {
    const { symbol, quantity, priceOnPurchase } = addAssetDto;

    // Find user
    const user = await this.usersRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check valid asset
    const asset = await this.assetService.getAssetBySymbol(symbol);

    if (!asset) {
      throw new NotFoundException('Asset not found');
    }

    // Create asset transaction
    const assetTransaction = new AssetTransactions();
    assetTransaction.symbol = symbol;
    assetTransaction.quantity = new Decimal(quantity).toString();
    assetTransaction.price_on_purchase = new Decimal(priceOnPurchase).toString();
    assetTransaction.user = user;

    await this.assetTransactionsRepository.save(assetTransaction);

    return assetTransaction;
  }

  async editAsset(editAssetDto: EditAssetDto, userId: number) {
    const { symbol, quantity } = editAssetDto;

    // Start transaction
    await this.dataSource.transaction(async (transactionalEntityManager) => {
      // Find user asset
      const userAsset = await transactionalEntityManager.find(AssetTransactions, {
        where: {
          user: { id: userId },
          symbol: symbol,
        },
        order: {
          created_at: 'ASC',
        },
      });

      if (userAsset.length === 0) {
        throw new NotFoundException('Asset not found');
      }

      const currentTotal = userAsset.reduce((sum, tx) => {
        const qty = new Decimal(tx.quantity);

        const signedQty = tx.transaction_type === TransactionType.ADJUSTMENT ? qty.neg() : qty;

        return sum.plus(signedQty);
      }, new Decimal(0));

      const target = new Decimal(quantity);
      const diff = target.minus(currentTotal);

      if (diff.isZero()) return;

      const assetTransaction = new AssetTransactions();
      assetTransaction.user_id = userId;
      assetTransaction.symbol = symbol;
      assetTransaction.quantity = diff.abs().toString();
      assetTransaction.price_on_purchase = userAsset[0].price_on_purchase;

      assetTransaction.transaction_type = diff.gt(0)
        ? TransactionType.BUY
        : TransactionType.ADJUSTMENT;

      await transactionalEntityManager.save(assetTransaction);
    });

    return { success: true };
  }

  async deleteAsset(symbol: string, userId: number) {
    // Start transaction
    await this.dataSource.transaction(async (transactionalEntityManager) => {
      // Find user asset
      const userAsset = await transactionalEntityManager.find(AssetTransactions, {
        where: {
          user: { id: userId },
          symbol: symbol,
        },
      });

      if (userAsset.length === 0) {
        throw new NotFoundException('Asset not found');
      }

      await transactionalEntityManager.delete(
        AssetTransactions,
        userAsset.map((a) => a.id),
      );
    });

    return { success: true };
  }
}
