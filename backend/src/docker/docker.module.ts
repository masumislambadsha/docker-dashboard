import { Global, Module } from '@nestjs/common';
import { DockerService } from './docker.service.js';

@Global()
@Module({ providers: [DockerService], exports: [DockerService] })
export class DockerModule {}
