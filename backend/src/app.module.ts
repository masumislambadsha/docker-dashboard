import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { DockerModule } from './docker/docker.module.js';
import { ContainersController } from './containers/containers.controller.js';
import { VolumesController } from './volumes/volumes.controller.js';
import { NetworksController } from './networks/networks.controller.js';

@Module({
  imports: [DockerModule],
  controllers: [
    AppController,
    ContainersController,
    VolumesController,
    NetworksController,
  ],
})
export class AppModule {}
