import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";
import Logo from "../Logo";
import { Button } from "../ui/button";

export default function Footer() {
  return (
    <footer className="bg-white py-10 lg:py-20">
      <div className="capped-width flex flex-col gap-8">
        <div className="flex flex-col gap-8 lg:flex-row items-center justify-between lg:border-b lg:pb-8">
          <div className="flex flex-col gap-4">
            <h3 className="max-w-xs text-2xl lg:text-4xl font-bold">
              Have you any questions?
            </h3>
            <Button className="w-full lg:w-auto">Contact support</Button>
          </div>
          <div className="grid grid-cols-3 gap-4 lg:gap-8 border-y py-8 lg:border-y-0 lg:py-0">
            <div className="flex flex-col gap-5">
              <h4 className="font-medium">PRODUCTS</h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link href="#">Analytics</Link>
                </li>
                <li>
                  <Link href="#">Exchange</Link>
                </li>
                <li>
                  <Link href="#">Wallet</Link>
                </li>
                <li>
                  <Link href="#">Earn</Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              <h4 className="font-medium">WHO ARE WE</h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link href="#">Careers</Link>
                </li>
                <li>
                  <Link href="#">Press</Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              <h4 className="font-medium">WHY START NOW</h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link href="#">Learn</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3">
          <Logo />
          <div className="hidden lg:flex gap-8 items-center justify-center font-medium">
            <Link href="#">About</Link>
            <Link href="#">Earn</Link>
            <Link href="#">Prices</Link>
            <Link href="#">Join the team</Link>
          </div>
          {/* Socials Logo */}
          <div className="flex gap-4 items-center justify-end">
            <Link href="#">
              <Facebook />
            </Link>
            <Link href="#">
              <Twitter />
            </Link>
            <Link href="#">
              <Instagram />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
