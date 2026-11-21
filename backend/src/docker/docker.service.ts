import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import Docker from 'dockerode';

/** Thin wrapper around Dockerode that talks to the Docker Engine socket. */
@Injectable()
export class DockerService {
  readonly docker = new Docker({
    socketPath: process.env.DOCKER_SOCKET ?? '/var/run/docker.sock',
  });

  /** Run a Docker call and translate engine errors into HTTP errors. */
  async run<T>(fn: (docker: Docker) => Promise<T>): Promise<T> {
    try {
      return await fn(this.docker);
    } catch (err: any) {
      const status: number =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : err?.code === 'ENOENT' || err?.code === 'ECONNREFUSED'
            ? HttpStatus.SERVICE_UNAVAILABLE
            : HttpStatus.INTERNAL_SERVER_ERROR;
      const message =
        status === HttpStatus.SERVICE_UNAVAILABLE
          ? 'Cannot reach the Docker Engine. Is Docker running and the socket mounted?'
          : (err?.json?.message ?? err?.message ?? 'Docker error');
      throw new HttpException({ error: message }, status);
    }
  }

  /** Pull an image if it is not available locally. */
  async ensureImage(image: string): Promise<void> {
    await this.run(async (docker) => {
      try {
        await docker.getImage(image).inspect();
        return;
      } catch {
        // not present locally, pull it
      }
      const stream = await docker.pull(image);
      await new Promise<void>((resolve, reject) =>
        docker.modem.followProgress(stream, (e: unknown) =>
          e ? reject(e) : resolve(),
        ),
      );
    });
  }
}
