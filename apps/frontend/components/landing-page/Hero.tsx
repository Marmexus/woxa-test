import { Label } from "@radix-ui/react-label";
import Image from "next/image";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export default function Hero() {
  return (
    <div className="capped-width">
      <header className="relative w-full h-full">
        <Image
          src="/hero-decorative.png"
          alt="Decorative Background"
          width={1280}
          height={720}
          className="absolute top-0 left-0 w-full h-full object-contain -z-10"
        />
        <div className="mt-10 lg:mt-20 lg:max-w-2xl mx-auto flex flex-col gap-6 items-center justify-center text-center leading-6 tracking-wide z-10">
          <h1 className="text-4xl lg:text-7xl font-bold">
            Grow Your Wealth Faster with Woxa
          </h1>
          <p className="font-normal max-w-2xs lg:max-w-none">
            Upper is the easiest place to buy and sell your assets.{" "}
            <br className="hidden lg:block" /> Buy Bitcoin, Ethereum and other
            digital assets within minutes
          </p>

          {/* Enter email */}
          <form className="space-y-2 md:space-y-0 md:relative w-full max-w-xs md:max-w-md">
            <Label htmlFor="email-input" className="sr-only">
              Enter your email address
            </Label>
            <Input
              id="email-input"
              placeholder="Enter your email"
              className="md:h-12 md:pr-34 bg-white"
            />
            <Button
              type="submit"
              className="w-full md:w-auto md:absolute md:top-1/2 md:-translate-y-1/2 md:right-2 px-6 h-9 rounded-sm"
            >
              Get Started
            </Button>
          </form>

          <p>No waitlist - available for download now</p>
        </div>
      </header>

      {/* Hero image */}
      <div className="w-full h-full mt-6 lg:mt-10">
        <div className="capped-width">
          <Image
            src="/dashboard-screenshot.png"
            alt="Woxa platform dashboard showing portfolio"
            width={1280}
            height={720}
            priority
            sizes="(max-width: 768px) 100vw, 1280px"
            className="w-full h-full rounded-xl border-10 border-primary/50 object-contain"
          />
        </div>
      </div>

      {/* Increase you income */}
      <section className="relative flex flex-col gap-3 items-center justify-center text-center w-full my-16 lg:my-20">
        <Image
          src="/earn-decorative.png"
          alt=""
          width={1280}
          height={720}
          className="absolute top-0 left-0 w-full h-full object-contain -z-10"
          aria-hidden="true"
        />
        <h2 id="income-heading" className="text-3xl lg:text-5xl font-bold">
          Increase Your Income, Simply
        </h2>
        <p className="font-normal max-w-xs md:max-w-2xl">
          Grow your investments through everyday actions you already take.
        </p>
        <div className="w-full h-full max-w-2xl mx-auto">
          <Image
            src="/earn-illustrate.png"
            alt="Increase your income image"
            width={1280}
            height={720}
            className="w-full h-full object-cover"
          />
        </div>
        <Button className="mt-2 lg:mt-4 w-full md:w-auto">Get Started</Button>
      </section>
    </div>
  );
}
