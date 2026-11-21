import { Controller, Get } from '@nestjs/common';
import { DockerService } from './docker/docker.service.js';

@Controller()
export class AppController {
  constructor(private readonly docker: DockerService) {}

  @Get('health')
  async health() {
    const version = await this.docker.run((d) => d.version());
    return { status: 'ok', docker: version.Version };
  }
}
