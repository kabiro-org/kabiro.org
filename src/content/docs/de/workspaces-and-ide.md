---
title: "Workspaces, Browser-IDE & Yjs"
description: "Isolierte Substrate-Workspaces mit MEMORY/ROOTFS-Suspend, Browser-Theia-IDE, Remote-Desktop VNC und Yjs-Kollaboration."
section: "product"
sectionOrder: 2
order: 2
lang: "de"
slugKey: "workspaces-and-ide"
githubPath: "deploy/substrate/README.md"
---

Jedes Ticket und jede persönliche Entwicklungs-Session läuft in einem nativen **Substrate Actor** auf dedizierten gVisor-(`runsc`) oder Cloud-Hypervisor-microVM-Worker-Nodes.

<figure>
  <img src="/screens/ide-light.jpg" alt="Kabiro isolierter Kubernetes-Workspace mit Browser-Theia-IDE, Terminal und laufenden Services" class="dark:hidden" loading="lazy" />
  <img src="/screens/ide-dark.jpg" alt="Kabiro Browser-Theia-IDE Workspace im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Isolierter Workspace: Browser-Theia-IDE, verbessertes Terminal, Live-Services und dauerhaftes Pausieren/Fortsetzen in einem gVisor-Actor.</figcaption>
</figure>

## Dauerhaftes Suspend & Resume

Nach der ersten Source-Bereitstellung bleibt der native Actor kanonischer Eigentümer Ihrer Workspace-Dateien:

1. **Pausieren (Durable Suspend):** Ruft synchrones `SuspendActor` auf und prüft `durableSnapshot.state=COMPLETED` mit `MEMORY`-Fidelity (mit sauberem `ROOTFS`-Kalt-Fallback). Ruhende Workspaces verbrauchen null Rechenleistung und bewahren alle Dateien.
2. **Fortsetzen (Instant Wake):** Stellt den ursprünglichen Actor wieder her, ohne Dateien zu kopieren oder KI-Inferenz zu starten. Dateizugriffe, Terminal-Befehle oder SSH/MCP-Verbindungen wecken pausierte Compute-Ressourcen automatisch.
3. **Selbstheilung & Compute-Tiers:** Workspaces unterstützen konfigurierbare Compute-Tiers, DB-gestütztes **OOM-Auto-Step-Up** und automatische Idle-Pause-Wiederherstellung.

## Browser-Theia-IDE, Terminal & Remote-Desktop VNC

- Öffnen Sie die vollständige **Browser-Theia-IDE** direkt aus dem Top-Dock (`IDE`) mit integriertem Terminal und Live-Service-Steuerung.
- Prüfen Sie grafische Apps oder Browser-Testläufe in der schlanken **Remote-Desktop-VNC**-Ansicht.
- **App-Zustand blockiert niemals Quellcode:** Selbst wenn die Anwendung gerade nicht kompiliert oder startet, bleiben IDE, Terminal und Dateibaum voll nutzbar.

## Yjs-Kollaboration & explizite Schreib-Übergabe

- Persönliche Workspaces sind **standardmäßig privat** und lassen sich explizit zum Beobachten oder gemeinsamen Bearbeiten über **Yjs** in Echtzeit teilen.
- Ticket-Workspaces erzwingen eine klare Writer-Ownership, sodass Mensch und Agent niemals gegeneinander schreiben. Über die UI oder MCP `workspace({ action: "takeOver", workspaceID })` und `workspace({ action: "release", workspaceID })` übergeben Sie den Schreibzugriff sauber.
