import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { DockerService } from '../docker/docker.service.js';

@Controller('volumes')
export class VolumesController {
  constructor(private readonly docker: DockerService) {}

  @Get()
  async list() {
    const res = await this.docker.run((d) => d.listVolumes());
    return res.Volumes ?? [];
  }

  @Post('create')
  async create(@Body() body: { name?: string }) {
    const name = body?.name?.trim();
    if (!name) throw new BadRequestException({ error: '"name" is required' });
    await this.docker.run((d) => d.createVolume({ Name: name }));
    return { name };
  }

  @Delete(':name')
  async remove(@Param('name') name: string) {
    await this.docker.run((d) => d.getVolume(name).remove());
    return { message: 'removed', name };
  }
}
