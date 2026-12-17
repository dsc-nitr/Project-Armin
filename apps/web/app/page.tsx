import { Heading, Text } from "@repo/ui/core/typography";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-xl space-y-4 text-center">
        <Heading>Project Armin</Heading>
        <Text>
          Next.js monorepo starter with Turborepo, Tailwind CSS v4, shared UI,
          and shared types.
        </Text>
      </div>
    </main>
  );
}
