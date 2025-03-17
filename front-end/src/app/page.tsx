"use client";

import Card, { mockedCampaigns } from "@/components/card";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    console.log("Welcome to the ShadCN Next.js project!");
  });

  return (
    <div className="flex items-center justify-center min-h-screen p-4 md:p-8 bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-2xl rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-center">
            Welcome Student! 🎉
          </h1>
        </div>
        <div className="p-6 pt-0">
          <div className="p-4 text-muted-foreground">
            <p className="text-center">
              Please ensure you use ShadCN, Tailwind CSS, and follow the Figma
              design for this project. Additionally, follow the schema for
              files: all components must be inside the components folder.
            </p>

            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-md p-2 mt-4">
              <p className="font-medium text-amber-800 dark:text-amber-300">
                Important guidelines:
              </p>
              <ul className="list-disc pl-5 text-sm">
                <li>
                  <strong>Always use Tailwind CSS</strong> for styling and{" "}
                  <strong>never use inline CSS styles</strong>.
                </li>
                <li>
                  <strong>Use ShadCN&apos;s components</strong> for building the
                  UI.
                </li>
                <li>
                  <strong>Follow the Figma design</strong> for the application.
                </li>
                <li>
                  <strong>Use TypeScript</strong> for all components and
                  functions.
                </li>
                <li>
                  <strong>Use Next.js Image component</strong> for images to
                  ensure optimized images.
                </li>
                <li>
                  <strong>Create component variants</strong> using ShadCN&apos;s
                  variant pattern to avoid repetitive styling and ensure
                  consistency across the application. Example:
                  <div className="flex p-2">
                    <Button
                      asChild
                      variant="default"
                      className="h-auto font-normal"
                    >
                      <p>Default</p>
                    </Button>
                    <Button
                      asChild
                      variant="destructive"
                      className="h-auto font-normal"
                    >
                      <p>Destructive</p>
                    </Button>
                    <Button
                      asChild
                      variant="ghost"
                      className="h-auto font-normal"
                    >
                      <p>Ghost</p>
                    </Button>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="p-3 text-center">
            <p>Each donation campaign will be available under the URL:</p>
            <div className="mx-auto max-w-xs">
              <code className="block p-3 rounded-md bg-muted text-muted-foreground font-mono text-sm overflow-x-auto">
                url/[campaign]
              </code>
            </div>
            <Button asChild variant="link" className="mt-2 h-auto font-normal">
              <a
                href="https://nextjs.org/docs/pages/api-reference/functions/use-router"
                target="_blank"
                rel="noopener noreferrer"
              >
                Check docs for router
              </a>
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockedCampaigns.map((campaign, index) => (
              <Card
                key={index}
                name={campaign.name}
                description={campaign.description}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
