# kitchen-demo

A deliberately tiny Node application, used to exercise a
[Kitchen](https://github.com/Bermos/Kitchen) installation end to end: builds,
environments, previews, promotions and rollbacks.

It answers every path with JSON describing the environment it is running in,
and `/healthz` with `ok`. It has no dependencies and no Dockerfile, so it
builds through Cloud Native Buildpacks.
