import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000",
});

/** Pull a readable message out of an axios error. */
export function errMsg(e: unknown): string {
  if (axios.isAxiosError(e)) {
    const data = e.response?.data as { error?: unknown; message?: unknown } | undefined;
    if (data?.error) return String(data.error);
    if (data?.message) return String(data.message);
    if (e.code === "ERR_NETWORK")
      return "Cannot reach the backend API. Is it running?";
  }
  return e instanceof Error ? e.message : "Something went wrong";
}

export interface ContainerInfo {
  Id: string;
  Names: string[];
  Image: string;
  State: string;
  Status: string;
  Created: number; // unix seconds
  Ports: { PrivatePort: number; PublicPort?: number; Type: string }[];
}
export interface VolumeInfo {
  Name: string;
  Driver: string;
  Mountpoint: string;
}
export interface NetworkInfo {
  Id: string;
  Name: string;
  Driver: string;
  Scope: string;
}
export interface NetworkDetail extends NetworkInfo {
  IPAM?: { Config?: { Subnet?: string; Gateway?: string }[] };
  Containers?: Record<string, { Name: string; IPv4Address: string }>;
}
