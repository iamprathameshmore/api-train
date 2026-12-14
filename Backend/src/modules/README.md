# Feature modules

New backend features follow the controller -> service -> repository pattern
used in imrabo/backend.

```text
modules/
  feature_name/
    __init__.py
    controller.py
    service.py
    repository.py
    model.py
    schema.py
    tests/
      test_service.py
```

Keep HTTP concerns in `controller.py`, business rules in `service.py`,
database operations in `repository.py`, persistence definitions in
`model.py`, and Pydantic request/response contracts in `schema.py`.

Do not add business logic to `main.py` or issue database queries directly
from a controller. Existing routes are retained as compatibility adapters
until each feature is migrated and covered by tests.
