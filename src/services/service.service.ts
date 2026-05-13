import { mockApi } from './api';

export class ServiceService {
  static async getAllServices() {
    return mockApi.services.getAll();
  }
  static async getServiceBySlug(slug: string) {
    return mockApi.services.getBySlug(slug);
  }
  static async getFeaturedServices(limit?: number) {
    return mockApi.services.getFeatured(limit);
  }
}
