import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-1 flex-col">
      <div className="h-1.5 w-full shrink-0 bg-[linear-gradient(90deg,#FF9933_0_33%,#F4F1EC_33%_66%,#138808_66%_100%)]" />
      <div className="mx-auto my-auto flex w-full max-w-lg flex-col items-center py-10 pr-[max(1.25rem,env(safe-area-inset-right))] pl-[max(1.25rem,env(safe-area-inset-left))] text-center sm:py-16 sm:pr-[max(1.5rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))]">
        <Image
          src="/logo.png"
          alt="नेता मंच"
          width={1024}
          height={1024}
          quality={100}
          priority
          sizes="(max-width: 640px) 200px, 256px"
          className="h-auto w-[200px] rounded-[22%] sm:w-64"
        />
        <h1 className="mt-8 max-w-md text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          A desk for public life.
        </h1>
        <p className="mt-4 max-w-md text-base leading-7 text-[#5c5168] sm:text-lg sm:leading-8">
          Neta Manch is a social-political app. People, posts, and the record
          of what leaders say in public.
        </p>
        <p className="mt-8 text-sm font-medium tracking-[0.14em] text-brand uppercase">
          Coming soon
        </p>
      </div>
    </main>
  );
}
