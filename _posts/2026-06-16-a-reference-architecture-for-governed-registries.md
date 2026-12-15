---
title:  "How Databases Become Registries: An illustrated case using Spain's residents registry"
date:   2026-06-16 00:00:00 -0600
category: Registries
image: assets/images/covers/jan-antonin-kolar-lRoX0shwjUQ-unsplash.jpg
image-alt: Photo by <a href="https://unsplash.com/@jankolar?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Jan Antonin Kolar</a> on <a href="https://unsplash.com/photos/brown-wooden-drawer-lRoX0shwjUQ?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
tags: registries digital government
description: |
  todo: complete this
---

{% include components/panel.html type="info" title="This post is written as part of ongoing discussions at [GovStack Working Groups](https://govstack.global/govstack-technical-community/)." content="Credit given to participants in **Registries and Registration WG**, **Cross Functional ID WG** and **Architecture WG**; Individual people I would like to name, that have collaborated in these discussions are: David Higgins, Kristo Vaher, Mikael Linden, Yuliia Kravchenko, Sebastian Leidig, Xilene Siqueiro, Jeremi Joslin, Aleksander Reitsakas" %}

Everything that encodes who we are in front of a public institution hopefully lives on a database. GovStack's specification for Registries Building Block is defined as providing "services to other Building Blocks and to external systems, to store and manage data/claims on any entity (persons, places, and things) in forms of uniquely identiﬁable records in a database."



## Whole-of-Government requires more than Building Blocks

In an [earlier post]({% post_url 2026-04-27-how-different-identities-can-coexist %}) I documented how four different digital identities can be used to complete one municipal procedure in Barcelona — the **Padró Municipal d'Habitants**, the register of residents. That post looked at the *identity* side of the story. This one steps back to look at the procedure itself, because the padró is a perfect example of something GovStack has not, until now, had a good word for: a **governed registry**.

In [GovStack](https://govstack.global/) we describe reusable software components called **Building Blocks**. The [Registry Building Block](https://specs.govstack.global/registry/2-description) specifies what a registry component must do — store records, manage their lifecycle, expose them through an API.[^govstack-registry-bb] But a register of residents is not just a database. The Barcelona padró only works because:

- A **law** says the register must exist, and puts someone in charge of keeping it;
- A **national body** reconciles every municipality's copy so a person cannot be registered in two places at once;
- Everyone agrees on the **minimum set of fields** a resident record must contain;
- There exists a whole layer of **shared digital infrastructure** — electronic identities, electronic signatures, certificate validation — lets residents prove who they are and lets the resulting certificate be trusted anywhere in the country.

Take any one of those away and the registry stops being trustworthy. In the blog-post *Achieving technical interoperability in government systems: From Protocol to Whole-of-Government*[^whole-of-gov] Vaher, Lüeck and Ramkumar define whole-of-government interoperability as being achieved "once all parties agree on how data is being exchanged and used". While gathering data and managing is achieved by the Registration BB and the Registries BB, achieving Whole-of-Government interoperability for a Registry, say, making a registry achieving the status of a **trusted** registry, and being referred-to by other parties as the **single source of truth** requires something beyond the Building Blocks. 

This piece is provided as part of a wider conversation on Reference Architectures in the context of GovStack that extend the **PAERA document**, specially on its **chapter 2, on Reference Architectures**[^paera-digital-trans], as well as GovStack's general Interoperability Framework[^govstack-interop-arch]. It is part of an ongoing conversation on adjusting the GovStack approach to interoperability. It exemplifies what the term **Reference Architecture** would do for governed Registries, and how to use it to describe specific instances of it, in this case Spain's Residents registry.

## What is a Reference Architecture?

Borrowing from the international standard for architecture description (ISO/IEC/IEEE 42010[^iso-42010]) and from one of the best-known examples of the genre, the Industrial Internet Reference Architecture[^iira], a **Reference Architecture** is *reusable guidance for a whole class of related systems*. It is not software and it is not a single country's implementation. It describes the moving parts a system in that class *may or may not* have, and lets each government decide how to assemble them.

A GovStack Reference Architecture describes those parts through four **viewpoints** — the same interoperability layers GovStack already uses to talk about whole-of-government interoperability[^govstack-interop-arch]:

- **Governance** — the *legal* basis (what authorises the system to exist) and the *organisational* arrangement (who is responsible for what);
- **Semantic** — what the data *means*: the shared fields, vocabularies and schemas;
- **Technical** — how the systems actually *talk*: the protocols, APIs and exchange patterns;
- **Infrastructure** — the shared *prerequisites* everything relies on: identity systems, signature services, trust anchors, registries.

The same registry pattern, described once, can then be applied at national, regional or municipal level. Barcelona applies it municipally — and that is exactly what makes it such a clear worked example.

## The Governed Registries Reference Architecture

A **governed registry** is a register whose existence, custody and reconciliation are defined by rule, so that records kept locally carry trust globally. At the centre is a registry; around it sit the four viewpoints that make it *governed*:

```mermaid
graph TD                                                                                 
    GOV["GOVERNANCE viewpoint\nLegal: a law creates the registry & assigns custody\nOrg: 
         who gathers, who reconciles, who issues"]                                                
    SEM["SEMANTIC \nviewpoint\nminimum record fields & meaning"]                           
    REG["REGISTRY (BB)\nat the centre"]                                                  
    INF["INFRASTRUCTURE \nviewpoint\nidentity, signature, trust anchors"]                  
    TEC["TECHNICAL \nviewpoint\nhow copies are exchanged,\nauthenticated and certified"]   
    GOV <--> REG                                                                         
    SEM <--> REG                                                                         
    REG <--> INF                                                                         
    TEC <--> REG  
```

The Registry Building Block is autonomous — it can be specified and tested on its own. But to deliver a *governed* registry it depends on the four viewpoints around it. Let us walk through each one using the Barcelona padró.

### Governance — Legal: a law brings the registry into being

The padró is not a product someone decided to build; it is a register the law *requires*. **Ley 7/1985 (Reguladora de las Bases del Régimen Local, LBRL)** establishes the *Padrón Municipal* as a mandatory register in every municipality (Article 15) and states what it is for.[^ley-lbrl] **Ley 4/1996** then modernised it into the *padrón continuo* — a permanently maintained, computerised register rather than a periodic census.[^ley-padron-1996]

The crucial governance move is in **Article 17 LBRL**: it makes municipalities responsible for *creating and maintaining* their own padrón, and it gives a single national body the duty to *coordinate and reconcile* all of them. A law that would otherwise produce thousands of disconnected local lists instead produces one coherent national infrastructure. This is the defining feature of a governed registry: **custody is local, but the rules and reconciliation are shared.**

### Governance — Organisational: who gathers, who reconciles, who issues

The legal text translates into clear institutional roles:

| Role in the Reference Architecture | Who plays it in Barcelona |
|---|---|
| **Registrar** (gathers and maintains records) | The **Ajuntament de Barcelona**, like every other Spanish municipality |
| **Reconciliation authority** (deduplicates across registrars) | The **Instituto Nacional de Estadística (INE)** — it ensures nobody is registered in two municipalities and maintains the authoritative national record[^rd-padron-2024] |
| **Certificate issuer** (produces trusted proof for residents) | The Ajuntament, issuing the *certificat d'empadronament* under its own institutional seal[^ajuntament-seu] |
| **Relying parties** (consume the certificate) | Schools, the health service, immigration, courts, banks — anywhere in Spain and the EU |

This division of labour is the answer to the question *"who is in charge?"* — and it is reusable. Any governed registry needs a registrar, a reconciliation authority and a way to issue trusted proof; the Reference Architecture names those roles so another country can fill them with its own institutions.

### Semantic — the minimum fields a record must contain

For local registers to reconcile into one national record, they must agree on *what a resident record is*. **Ley 4/1996 set the mandatory minimum content** of every padrón entry (amending Article 16 LBRL).[^ley-padron-1996] Every municipality, regardless of its software, must capture at least:

- Name and surnames
- Sex
- Habitual address
- Nationality
- Place and date of birth
- National identity document number (DNI) — or, for foreign nationals, the equivalent document (NIE / passport)
- Academic or school qualification held
- Any further data needed for the electoral census, subject to fundamental-rights safeguards

This list **is the semantic layer**. It is the shared vocabulary that lets the INE merge Barcelona's records with Girona's, and lets a certificate issued in one municipality be understood everywhere. In GovStack terms, this is the data model the Registry Building Block must hold — but the *authority* for that model lives in the law, not in the software.

### Technical — how the copies are exchanged, authenticated and certified

The technical viewpoint covers how the systems actually communicate:

- **Registrar → reconciliation authority.** Every change a municipality makes is transmitted to the INE. **Real Decreto 141/2024** moved this from monthly batches to **real-time updates**, so the national record is always current.[^rd-padron-2024]
- **Resident → registrar.** A resident registers or requests a certificate online through Barcelona's *Seu Electrònica*, authenticating with any accepted electronic identity. The identity federation that makes this possible — the AOC's VALId gateway and the national Cl@ve gateway — is the subject of the [previous post]({% post_url 2026-04-27-how-different-identities-can-coexist %}).[^valid-docs]
- **Certificate → relying party.** The certificate the Ajuntament issues carries a **Código Seguro de Verificación (CSV)** and an electronic seal, defined by **Ley 39/2015**, so any third party can confirm it is genuine online — making a digital certificate as valid as a paper original.[^ley-39-2015]

These are the *contracts and patterns* of the architecture. They are deliberately separable from the infrastructure that fulfils them, which is the last viewpoint.

### Infrastructure — the shared prerequisites that make trust possible

This is the layer the user of the registry never sees but cannot do without. For Barcelona's padró to be created with a reliable identity and certified in a way others trust, Spain provides a stack of shared, reusable digital infrastructure:

- **Electronic identity systems** — DNIe, Cl@ve, the FNMT certificate and Catalonia's idCAT Mòbil — so a resident can prove who they are when registering, even with a *local* identity like idCAT Mòbil;
- **Electronic signature and seal services** — Cl@ve Firma, the FNMT and DNIe certificates — so submissions can be signed and certificates sealed with legal force;
- **Trust anchors and validation infrastructure** — the @firma platform, the Spanish Trusted List and the EU Trust Service Status List — so any signature or seal can be validated against a recognised root;
- **The national register itself** — the INE's coordinated database — and the municipal electronic offices that connect to it.

Notice that these are not part of the registry; they are *shared infrastructure the registry leans on*. The same identity and signature infrastructure serves tax filing, healthcare and dozens of other procedures. This is precisely why a governed registry is a *systemic* achievement: it reuses infrastructure that already exists for the whole government.

## Putting it together: the Building Blocks around the registry

Mapping the architecture back to GovStack makes the dependency explicit. The Registry Building Block is at the centre, but it is enabled by others:

| Viewpoint | Barcelona instance | GovStack Building Block |
|---|---|---|
| **Registry (centre)** | The padró municipal — records of residents | **Registry BB** — record storage, lifecycle, API[^govstack-registry-bb] |
| **Infrastructure** | idCAT Mòbil and other eIDs prove the resident's identity at registration | **Identity BB** — federated identity, upstream federation[^govstack-id-federated] |
| **Infrastructure** | Cl@ve Firma / FNMT / DNIe sign submissions and seal certificates | **eSignature BB**[^govstack-esig-bb] |
| **Technical / Governance** | Data shared between Ajuntament and INE under the LBRL and data-protection law | **Consent BB** for downstream disclosure of the certificate[^govstack-consent-bb] |
| **Infrastructure (trajectory)** | The empadronament certificate becomes a verifiable credential in the EUDI Wallet | **Wallet BB**[^govstack-wallet-bb] |

The arrow worth remembering points *inward*: the registry is the point of the exercise, but it is only trustworthy because the legal, organisational, semantic, technical and infrastructure pieces around it are all in place.

## Why describe it this way?

Naming these parts as a Reference Architecture does three useful things:

1. **It makes the pattern portable.** A government that wants a trustworthy population register can ask: *do we have a law that creates it and assigns custody? a body that reconciles copies? an agreed minimum record? identity and signature infrastructure to lean on?* Those are the same questions whether the register is run nationally or, as in Barcelona, municipally.
2. **It keeps Building Blocks honest about their boundaries.** The Registry BB stays small and reusable; the Reference Architecture, not the BB specification, carries the legal and organisational context.
3. **It tells you what is missing.** If a country has the Registry BB but no reconciliation authority, the Reference Architecture shows you the gap before it becomes a duplicated-records problem.

The Barcelona padró is one implementation of a Governed Registries Reference Architecture. The next step is to write that Reference Architecture down properly — its roles, its viewpoints and the contracts between them — so that it can be reused well beyond Spain. That is the work this blog is building towards.

---

## Sources consulted

- Instituto Nacional de Estadística. "Padrón Municipal — Legislación." [https://idapadron.ine.es/repositorio/legislacion/a2301alt.htm](https://idapadron.ine.es/repositorio/legislacion/a2301alt.htm).
- Ajuntament de Barcelona. "Registration at the Municipal Register of Residents." Barcelona International Welcome. [https://www.barcelona.cat/internationalwelcome/en/registration-municipal-register-residents-city-barcelona](https://www.barcelona.cat/internationalwelcome/en/registration-municipal-register-residents-city-barcelona).
- GovStack Initiative. *GovStack Architecture — 4. Interoperability Architecture.* [https://specs.govstack.global/architecture/4-interoperability-architecture](https://specs.govstack.global/architecture/4-interoperability-architecture).

---

## References

[^iso-42010]: ISO, IEC, and IEEE. *ISO/IEC/IEEE 42010:2022 — Software, systems and enterprise — Architecture description.* Geneva: ISO/IEC; New York: IEEE, 2022. [https://www.iso.org/standard/74393.html](https://www.iso.org/standard/74393.html).

[^iira]: Industrial Internet Consortium. *The Industrial Internet of Things, Volume G1: Reference Architecture (IIRA), Version 1.10.* Industrial Internet Consortium, 2022. [https://www.iiconsortium.org/IIRA/](https://www.iiconsortium.org/IIRA/).

[^govstack-interop-arch]: GovStack Initiative. *GovStack Architecture — 4. Interoperability Architecture.* [https://specs.govstack.global/architecture/4-interoperability-architecture](https://specs.govstack.global/architecture/4-interoperability-architecture).

[^paera-digital-trans]: GovStack Initiative. *PAERA, Chapter 2, State of Digital Transformation* GovStack, 2024. [https://specs.govstack.global/paera/2.-state-of-digital-transformation](https://specs.govstack.global/paera/2.-state-of-digital-transformation)

[^whole-of-gov]: Vaher, Kristo; Lüeck, Nico; Ramkumar, Ps. *Achieving technical interoperability in government systems: From Protocol to Whole-of-Government*, GovStack 2025. [https://govstack.global/news/achieving-technical-interoperability-in-government-systems-from-protocol-to-whole-of-government/](https://govstack.global/news/achieving-technical-interoperability-in-government-systems-from-protocol-to-whole-of-government/)

[^govstack-registry-bb]: GovStack Initiative. *Registry Building Block Specification, Section 2: Description.* GovStack, 2024. [https://specs.govstack.global/registry/2-description](https://specs.govstack.global/registry/2-description).

[^ley-lbrl]: Spain. *Ley 7/1985, de 2 de abril, Reguladora de las Bases del Régimen Local.* Boletín Oficial del Estado, núm. 80, 3 de abril de 1985. Articles 15–17. [https://www.boe.es/buscar/doc.php?id=BOE-A-1985-5392](https://www.boe.es/buscar/doc.php?id=BOE-A-1985-5392).

[^ley-padron-1996]: Spain. *Ley 4/1996, de 10 de enero, por la que se modifica la Ley 7/1985, de 2 de abril, Reguladora de las Bases del Régimen Local, en relación con el Padrón Municipal.* Boletín Oficial del Estado, núm. 11, 12 de enero de 1996. Amends Article 16 LBRL to set the mandatory minimum content of each padrón entry. [https://www.boe.es/buscar/doc.php?id=BOE-A-1996-753](https://www.boe.es/buscar/doc.php?id=BOE-A-1996-753).

[^rd-padron-2024]: Spain. *Real Decreto 141/2024, de 6 de febrero, por el que se modifica el Real Decreto 1690/1986, de 11 de julio.* Boletín Oficial del Estado, núm. 33, 7 de febrero de 2024. Introduces real-time transmission from municipalities to the INE. [https://www.boe.es/buscar/doc.php?id=BOE-A-2024-2248](https://www.boe.es/buscar/doc.php?id=BOE-A-2024-2248).

[^ajuntament-seu]: Ajuntament de Barcelona. "Alta al Padró Municipal d'Habitants — Seu Electrònica." Accessed June 2026. [https://seuelectronica.ajuntament.barcelona.cat/oficinavirtual/es/tramit/20200001402/](https://seuelectronica.ajuntament.barcelona.cat/oficinavirtual/es/tramit/20200001402/).

[^valid-docs]: Consorci AOC. "VALId 2.0 — Developer Documentation." GitHub Pages, 2024. [https://consorciaoc.github.io/VALId2/](https://consorciaoc.github.io/VALId2/). See also: Consorci AOC. "VALId Service." [https://www.aoc.cat/en/serveis-aoc/valid/](https://www.aoc.cat/en/serveis-aoc/valid/).

[^ley-39-2015]: Spain. *Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas.* Boletín Oficial del Estado, núm. 236, 2 de octubre de 2015. Article 27 (legal equivalence of digital documents with a verifiable CSV). [https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565](https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565).

[^govstack-id-federated]: GovStack Initiative. *Identity Building Block Specification, Section 2: Description.* GovStack, 2024. [https://specs.govstack.global/identity/2-description](https://specs.govstack.global/identity/2-description).

[^govstack-esig-bb]: GovStack Initiative. *eSignature Building Block Specification, Section 2: Description.* GovStack, 2024. [https://specs.govstack.global/esignature/2-description](https://specs.govstack.global/esignature/2-description).

[^govstack-consent-bb]: GovStack Initiative. *Consent Building Block Specification, Section 2: Description.* GovStack, 2024. [https://specs.govstack.global/consent/2-description](https://specs.govstack.global/consent/2-description).

[^govstack-wallet-bb]: GovStack Initiative. *Wallet Building Block Specification, Section 2: Description.* GovStack, 2024. [https://specs.govstack.global/wallet/2-description](https://specs.govstack.global/wallet/2-description).
