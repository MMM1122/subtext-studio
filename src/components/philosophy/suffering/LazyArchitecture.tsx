"use client";
import dynamic from "next/dynamic";
import { Loading } from "@/components/ui/misc";

export const LazyArchitecture = dynamic(() => import("./Architecture").then((m) => m.Architecture), { ssr: false, loading: () => <Loading /> });
