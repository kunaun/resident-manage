# LPR / Gate Integration Design

Status: discovery and design only. Existing LPR vendor/model, controller model, network topology and API capability are unknown. Do not connect to or control the live barrier until the vendor integration and safety behavior are confirmed.

## Goals
- Associate recognized plate numbers with approved household vehicles.
- Record entry/exit events, checkpoint, event time, recognition confidence and evidence reference.
- Identify the likely destination house only for registered vehicles or explicitly declared visitors.
- Preserve existing gate controller authorization as the authority for opening the barrier.
- Support Discord notifications as an optional delivery channel, not as the event database or gate controller.

## Recommended topology

```text
LPR Camera / NVR / Existing Access Control
       | LAN HTTP(S) webhook, vendor API, SDK, TCP or MQTT (capability-dependent)
       v
On-premises Village Gate Connector
       | outbound HTTPS with signed request / VPN
       v
Resident Manage API
       | validate + normalize + deduplicate
       v
PostgreSQL (vehicle registry, checkpoints, gate events, audit)
       |                    |
       v                    v
Admin / Guard live view    Notification worker -> Discord / Web Push
```

Prefer an on-premises connector because cameras and controllers commonly live on a private LAN. It can buffer events during internet outages and forward them securely when connectivity returns. Do not expose camera or controller admin interfaces directly to the public internet.

## Integration discovery sequence
1. Identify camera, NVR/VMS and gate controller brands/models from device labels, admin UI or installer.
2. Obtain vendor manual/API/SDK and firmware version.
3. Confirm whether the system can send event push (HTTP/HTTPS webhook), provide a pull API, or emit TCP/MQTT/ONVIF events.
4. Determine whether direction (IN/OUT), lane/checkpoint ID, timestamp, plate text, confidence, snapshot and event ID are provided.
5. Determine where the barrier decision currently happens: camera allowlist, access controller, parking software or guard console.
6. Test in read-only/monitor mode first. Keep the existing barrier decision unchanged.
7. Only consider control integration after vendor-supported interfaces, fail-safe behavior, local operation and installer approval are verified.

Some manufacturers document HTTP POST event delivery and/or APIs, but this is model/firmware-specific. Never assume a camera supports a generic webhook or barrier relay.

## Event processing
- Receive event at a local connector.
- Authenticate source by network allowlist plus vendor credentials/signature/token where supported.
- Normalize plate text (retain raw value and normalized value; do not silently discard Thai characters).
- Deduplicate repeated camera reads using vendor event ID where available; otherwise use a short configurable fingerprint window based on checkpoint, plate, direction and timestamp.
- Resolve the plate against active vehicle registrations.
- Record unmatched/low-confidence reads as "unknown"; do not guess a house.
- Store snapshot securely with restricted access and retention policy.
- Forward normalized event to cloud API over outbound HTTPS; retry with backoff and local queue.
- Return a quick acknowledgement to the camera where required.
- Notify only authorized channels and roles.

## Access-control safety
- LPR recognition is not itself proof of authorization.
- Resident Manage must not send an open command based only on a database match.
- Keep the current controller's local whitelist/decision path intact during phase 1.
- Any future control command must use the manufacturer's supported API/relay, authenticated and audited, with local fail-safe, manual override, anti-tailgating and obstruction safety handled by certified gate hardware.
- Internet/cloud outage must not trap vehicles or disable emergency/manual operation.

## Data model
- `vehicles`: household vehicle registration, plate, province, vehicle description, active status.
- `gate_checkpoints`: named entrance/exit lane and direction.
- `gate_devices`: camera/controller inventory and connector mapping; secrets stored outside ordinary rows.
- `gate_events`: raw and normalized plate, direction, timestamp, confidence, matched vehicle/house, checkpoint, evidence reference, processing status.
- `gate_event_delivery`: notification delivery status; never use Discord as the source of truth.
- `audit_logs`: administrative changes and any access-control action.

## Privacy
Plate data linked to a household can identify residents' movements and must be treated as sensitive personal data in operational practice. Provide clear notice, define purpose and lawful basis with the village's PDPA adviser, limit access, set retention periods, protect snapshots, log administrator access, and avoid broadcasting plate numbers/house numbers into public Discord channels. Prefer private staff channels or aggregate alerts; residents should see only their own household's events if the village adopts resident-facing notifications.

## Phased rollout
A. Inventory equipment and network; no code controls barrier.
B. Read-only event ingestion; guard/admin dashboard; validate accuracy.
C. Vehicle registry and household mapping; unknown-plate review workflow.
D. Optional private Discord/Web Push alerts with resident consent and access checks.
E. Only after vendor and safety review: supported controller integration, tested locally and with manual fallback.

## Information needed from the site
- Photos of camera and controller labels/model numbers.
- Screenshot of the LPR/NVR/access-control software device page (hide passwords, IPs if desired).
- Number of gates/lanes and which are entry vs exit.
- Whether the current barrier opens automatically for recognized plates.
- Whether guard software already shows plate logs and exports CSV.
- Installer/maintenance vendor contact or manuals.
