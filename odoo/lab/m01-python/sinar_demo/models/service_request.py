import logging

from . import REGISTRY   # relative import: "." = paket sinar_demo.models

_logger = logging.getLogger(__name__)   # nama logger = nama modul lengkap


class ServiceRequest:
    _name = "sinar.service.request"


REGISTRY.append(ServiceRequest._name)
_logger.info("model %s dimuat", ServiceRequest._name)
