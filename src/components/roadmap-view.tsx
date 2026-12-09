"use client";

import { useState } from "react";
import { roadmapStages, type RoadmapNode } from "@/data/roadmap";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ExternalLink, BookOpen } from "lucide-react";
import Link from "next/link";

export function RoadmapView() {
  const [selected, setSelected] = useState<{
    node: RoadmapNode;
    stage: string;
    color: string;
  } | null>(null);

  return (
    <div className="space-y-4">
      {roadmapStages.map((stage, si) => (
        <section key={stage.id} className="relative">
          <div className="flex items-start gap-3 mb-3">
            <span
              className={`mt-2 size-3 rounded-full shrink-0 ${stage.dot} glow`}
            />
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2">
                مرحله {si + 1}: {stage.title}
              </h2>
              <p className="text-sm text-muted-foreground">{stage.subtitle}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pr-6">
            {stage.nodes.map((node) => (
              <button
                key={node.id}
                onClick={() =>
                  setSelected({ node, stage: stage.title, color: stage.color })
                }
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all cursor-pointer ${stage.color}`}
              >
                {node.label}
              </button>
            ))}
          </div>
        </section>
      ))}

      <Dialog open={!!selected} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <Badge variant="purple" className="w-fit">
              {selected?.stage}
            </Badge>
            <DialogTitle className="text-right mt-1">
              {selected?.node.label}
            </DialogTitle>
            <DialogDescription className="text-right leading-7">
              {selected?.node.desc}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-wrap gap-2">
            {selected?.node.link && (
              <Button asChild size="sm">
                <Link href={selected.node.link}>
                  <BookOpen className="size-4" />
                  {selected.node.linkLabel || "درس مرتبط"}
                  <ChevronLeft className="size-3.5" />
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" size="sm">
              <a
                href="https://threejs.org/docs/"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink className="size-4" />
                مستندات رسمی three.js
              </a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
