import { mockServices } from "@/mock/services.mock";
import { Service } from "@/types";

export const getServices = async (): Promise<Service[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockServices;
};

export const getServiceBySlug = async (slug: string): Promise<Service | undefined> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockServices.find((s) => s.slug === slug);
};

export const getPopularServices = async (limit: number = 6): Promise<Service[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [...mockServices]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};
