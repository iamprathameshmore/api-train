# Backend architecture

API Train is aligned incrementally with the module-oriented architecture used by
[imrabo/backend](https://github.com/imrabo/backend). The authentication feature
is the first migrated module. Existing non-auth routes remain in place until
they can be migrated without changing endpoint contracts.

## Target structure

```text
Backend/src/
  common/
    config/
    database/
    dependencies/
    exceptions/
    lifespan/
    middleware/
    responses/
    security/
    utils/
  modules/
    auth/
      controller.py
      service.py
      repository.py
      model.py
      schema.py
      __init__.py
    api/
      controller.py
      service.py
      repository.py
      model.py
      schema.py
      __init__.py
  main.py
```

## Module contract

Each feature owns its controller, service, repository, persistence model and
request/response schemas.

- **Controller:** FastAPI router, HTTP status codes, request parsing and response
  mapping. It must not contain database queries or business rules.
- **Service:** business rules and orchestration. It depends on repository
  interfaces, not on FastAPI request objects.
- **Repository:** Beanie/MongoDB persistence queries and document mapping.
- **Model:** persistence document definitions only.
- **Schema:** Pydantic request and response contracts.
- **Common:** cross-cutting infrastructure shared by multiple modules.

The intended request flow is controller -> service -> repository -> database.
A module must not import another module's repository directly; expose a service
or a shared contract instead.

## Migration rules

1. Keep existing endpoint paths and response contracts stable.
2. Move one feature at a time from `src/routes`, `src/services`,
   `src/model` and `src/dto` into `src/modules/<feature>`.
3. Keep a thin compatibility router in `src/routes` when older imports still
   depend on the original route path.
4. Move reusable infrastructure into `src/common` only when it has multiple
   consumers.
5. Register each module router from `src/main.py`.
6. Add unit tests for services and repository integration tests before removing
   the legacy route adapter.
7. Do not combine the architecture migration with a database-engine migration.

See `src/modules/README.md` for the feature template.
