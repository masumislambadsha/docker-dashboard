import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { DockerService } from '../docker/docker.service.js';

interface CreateContainerBody {
  image?: string;
  name?: string;
  port?: string; // "8080:80"
}

@Controller('containers')
export class ContainersController {
  constructor(private readonly docker: DockerService) {}

  @Get()
  list() {
    return this.docker.run((d) => d.listContainers({ all: true }));
  }

  @Post('create')
  async create(@Body() body: CreateContainerBody) {
    const image = body?.image?.trim();
    if (!image) throw new BadRequestException({ error: '"image" is required' });
    const name = body.name?.trim() || undefined;

    const opts: Record<string, any> = { Image: image, name };
    const port = body.port?.trim();
    if (port) {
      const m = /^(\d{1,5}):(\d{1,5})(?:\/(tcp|udp))?$/.exec(port);
      if (!m)
        throw new BadRequestException({
          error: '"port" must look like "8080:80"',
        });
      const proto = m[3] ?? 'tcp';
      opts.ExposedPorts = { [`${m[2]}/${proto}`]: {} };
      opts.HostConfig = {
        PortBindings: { [`${m[2]}/${proto}`]: [{ HostPort: m[1] }] },
      };
    }

    await this.docker.ensureImage(image);
    return this.docker.run(async (d) => {
      const container = await d.createContainer(opts as any);
      await container.start();
      const info = await container.inspect();
      return { id: info.Id, name: info.Name.replace(/^\//, ''), image };
    });
  }

  @Post(':id/start')
  @HttpCode(200)
  async start(@Param('id') id: string) {
    await this.docker.run((d) => d.getContainer(id).start());
    return { message: 'started', id };
  }

  @Post(':id/stop')
  @HttpCode(200)
  async stop(@Param('id') id: string) {
    await this.docker.run((d) => d.getContainer(id).stop());
    return { message: 'stopped', id };
  }

  @Post(':id/restart')
  @HttpCode(200)
  async restart(@Param('id') id: string) {
    await this.docker.run((d) => d.getContainer(id).restart());
    return { message: 'restarted', id };
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Query('force') force?: string) {
    await this.docker.run((d) =>
      d.getContainer(id).remove({ force: force === 'true' }),
    );
    return { message: 'removed', id };
  }
}
