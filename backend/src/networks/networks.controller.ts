import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
} from '@nestjs/common';
import { DockerService } from '../docker/docker.service.js';

interface CreateNetworkBody {
  name?: string;
  driver?: string;
  subnet?: string; // optional: custom subnet, e.g. 172.28.0.0/16
  gateway?: string; // optional: custom gateway, e.g. 172.28.0.1
}

@Controller('networks')
export class NetworksController {
  constructor(private readonly docker: DockerService) {}

  @Get()
  list() {
    return this.docker.run((d) => d.listNetworks());
  }

  @Post('create')
  async create(@Body() body: CreateNetworkBody) {
    const name = body?.name?.trim();
    if (!name) throw new BadRequestException({ error: '"name" is required' });
    const opts: Record<string, any> = {
      Name: name,
      Driver: body.driver?.trim() || 'bridge',
    };
    if (body.subnet || body.gateway) {
      opts.IPAM = {
        Driver: 'default',
        Config: [
          {
            ...(body.subnet ? { Subnet: body.subnet } : {}),
            ...(body.gateway ? { Gateway: body.gateway } : {}),
          },
        ],
      };
    }
    const net = await this.docker.run((d) => d.createNetwork(opts as any));
    return { id: net.id, name };
  }

  /** Optional: inspect a network (subnet, gateway, connected containers). */
  @Get(':id')
  inspect(@Param('id') id: string) {
    return this.docker.run((d) => d.getNetwork(id).inspect());
  }

  /** Optional: connect a running container to a network. */
  @Post(':id/connect')
  @HttpCode(200)
  async connect(@Param('id') id: string, @Body() body: { container?: string }) {
    if (!body?.container)
      throw new BadRequestException({ error: '"container" is required' });
    await this.docker.run((d) =>
      d.getNetwork(id).connect({ Container: body.container }),
    );
    return { message: 'connected', network: id, container: body.container };
  }

  /** Optional: disconnect a container from a network. */
  @Post(':id/disconnect')
  @HttpCode(200)
  async disconnect(
    @Param('id') id: string,
    @Body() body: { container?: string },
  ) {
    if (!body?.container)
      throw new BadRequestException({ error: '"container" is required' });
    await this.docker.run((d) =>
      d.getNetwork(id).disconnect({ Container: body.container }),
    );
    return { message: 'disconnected', network: id, container: body.container };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.docker.run((d) => d.getNetwork(id).remove());
    return { message: 'removed', id };
  }
}
