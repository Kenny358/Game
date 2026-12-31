"""Independent P5 action schema; existing room contracts stay frozen."""
from .protocol import DRIVING_ACTIONS

REVISION = 'flight-shift-v1.0'
ACTION_FIELDS = {name: set() for name in DRIVING_ACTIONS}
ACTION_FIELDS.update(grab={'item'}, give={'target'}, repair_hazard={'hazardId'},
                     microwave=set(), serve_passenger={'targetId'})


def capabilities():
    return {'driving': True, 'maintenance': True, 'meals': True, 'crewModels': False,
            'revision': REVISION, 'actions': list(ACTION_FIELDS)}
