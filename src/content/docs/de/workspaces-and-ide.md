---
title: "Workspaces, Browser-IDE & Yjs"
description: "Isolierte Substrate-Workspaces mit Memory-Suspend/Resume, Browser-Theia-IDE, VNC-Desktop und Yjs-Echtzeit-Kollaboration."
section: "product"
sectionOrder: 2
order: 2
lang: "de"
slugKey: "workspaces-and-ide"
githubPath: "deploy/substrate/README.md"
---

Jedes Ticket und jede persönliche Entwicklungs-Session läuft in einem isolierten **Substrate Actor** auf dedizierten gVisor- oder Cloud-Hypervisor-Runtime-Nodes.

## Dauerhaftes Suspend & Resume

- Nach der ersten Bereitstellung behält ein Workspace seinen nativen Actor und seine kanonischen Dateien dauerhaft.
- **Pausieren** führt natives Suspend aus (bevorzugt `MEMORY`-Snapshots mit `ROOTFS`-Fallback), sodass ruhende Workspaces keine Rechenleistung verbrauchen, aber Dateisystem und Zustand bewahren.
- **Fortsetzen** weckt pausierte Rechenleistung in Millisekunden beim Öffnen von Dateien, Ausführen von Befehlen oder SSH/MCP-Zugriff. Dateizugriff weckt Compute, startet aber **niemals** KI-Inferenz.
- Compute-Tiers unterstützen **OOM-Auto-Step-Up** sowie selbstheilende Idle-Pause-Wiederherstellung.

## Browser-Theia-IDE, Terminal & Remote-Desktop VNC

- Öffnen Sie die vollständige **Browser-Theia-IDE** direkt über das Top-Dock (`IDE`) mit verbessertem Terminal und Live-Service-Steuerung.
- Prüfen Sie grafische Apps oder automatisierte Browser-Läufe über die integrierte, schlanke **Remote-Desktop-VNC**-Ansicht.
- Der Gesundheitszustand der App blockiert niemals den Zugriff auf Quellcode oder UI: selbst wenn die Anwendung gerade nicht startet, bleiben IDE, Terminal und Dateibaum voll nutzbar.

## Yjs-Echtzeit-Kollaboration & Writer-Übergabe

- Persönliche Workspaces sind **standardmäßig privat** und lassen sich explizit zum Beobachten oder gemeinsamen Bearbeiten freigeben.
- Mehrere Entwickler, lokale MCP-Agenten und Browser-IDE-Sessions bearbeiten gemeinsame Dateien unter ihrer jeweiligen Identität live über **Yjs**.
- Ticket-Workspaces erzwingen explizite Schreib-Übergaben (`takeOverTicketEditing` / `releaseTicketEditing`), sodass sich Mensch und Agent niemals gegenseitig überschreiben.
