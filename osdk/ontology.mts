import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1811 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPrintRun = defineObject({
  apiName: "PrintRun",
  displayName: "Print Run",
  pluralDisplayName: "Print Runs",
  description: "A single press-production run on a registered press, tracking substrate, ink coverage, run duration, and quality disposition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runCode: str(),
    substrateType: str(),
    inkCoveragePercent: dbl(),
    totalSheets: int(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPressStation = defineObject({
  apiName: "PressStation",
  displayName: "Press Station",
  pluralDisplayName: "Press Stations",
  description: "A physical printing press or finishing/binding unit registered in the shop, with color-certification status and robotics-feed capability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    pressType: str(),
    colorCertified: bool(),
    roboticsFeedEnabled: bool(),
    lastCalibrationAt: ts(),
    operatingHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColorProfile = defineObject({
  apiName: "ColorProfile",
  displayName: "Color Profile",
  pluralDisplayName: "Color Profiles",
  description: "A managed color profile (ICC or shop-specific) governing ink density, gamut mapping, and press-specific color transforms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    colorSpace: str(),
    gamutVolume: dbl(),
    revisionCount: int(),
    lastUpdatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A quality-inspection event on a print run, recording defect findings, density readings, and inspector identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectorId: str(),
    defectCount: int(),
    densityReading: dbl(),
    inspectionResult: str(),
    inspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishingOrder = defineObject({
  apiName: "FinishingOrder",
  displayName: "Finishing Order",
  pluralDisplayName: "Finishing Orders",
  description: "A finishing/binding work order that chains trimming, folding, saddle-stitching, perfect-binding, or case-binding onto completed print runs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    bindingType: str(),
    trimSpec: str(),
    quantity: int(),
    dueDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the printing audit ledger, capturing state transitions, operator actions, and governance decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventHash: str(),
    operatorId: str(),
    eventType: str(),
    payloadDigest: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunOnPress = defineLink({
  apiName: "runOnPress",
  one: {
    object: objPrintRun,
    metadata: {
      apiName: "pressStations",
      displayName: "pressStations",
      pluralDisplayName: "pressStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPressStation,
    metadata: {
      apiName: "printRuns",
      displayName: "printRuns",
      pluralDisplayName: "printRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByProfile = defineLink({
  apiName: "governedByProfile",
  one: {
    object: objPrintRun,
    metadata: {
      apiName: "colorProfiles",
      displayName: "colorProfiles",
      pluralDisplayName: "colorProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColorProfile,
    metadata: {
      apiName: "printRuns",
      displayName: "printRuns",
      pluralDisplayName: "printRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectedBy = defineLink({
  apiName: "inspectedBy",
  one: {
    object: objPrintRun,
    metadata: {
      apiName: "qualityInspections",
      displayName: "qualityInspections",
      pluralDisplayName: "qualityInspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "printRun",
      displayName: "printRun",
      pluralDisplayName: "printRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFinishesInto = defineLink({
  apiName: "finishesInto",
  one: {
    object: objPrintRun,
    metadata: {
      apiName: "finishingOrders",
      displayName: "finishingOrders",
      pluralDisplayName: "finishingOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishingOrder,
    metadata: {
      apiName: "printRun",
      displayName: "printRun",
      pluralDisplayName: "printRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoggedInLedger = defineLink({
  apiName: "loggedInLedger",
  one: {
    object: objPressStation,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "pressStation",
      displayName: "pressStation",
      pluralDisplayName: "pressStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionStartPrintRun = defineCreateObjectAction({
  objectType: objPrintRun,
  apiName: "start-print-run",
  displayName: "Start Print Run",
  description: "Initiates a new print run on a registered press station, validating color-profile assignment and robotics-feed readiness before commencing production.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runCode: reqStr(),
    substrateType: reqStr(),
    inkCoveragePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompletePrintRun = defineCreateObjectAction({
  objectType: objPrintRun,
  apiName: "complete-print-run",
  displayName: "Complete Print Run",
  description: "Marks a print run as completed, triggering automatic quality-inspection scheduling and appending a state-change event to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runCode: reqStr(),
    substrateType: reqStr(),
    inkCoveragePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyPressStation = defineCreateObjectAction({
  objectType: objPressStation,
  apiName: "certify-press-station",
  displayName: "Certify Press Station",
  description: "Records a new color-certification event for a press station, updating the certification flag and logging the calibration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stationCode: reqStr(),
    pressType: reqStr(),
    colorCertified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "record-quality-inspection",
  displayName: "Record Quality Inspection",
  description: "Logs a quality-inspection result against a print run, capturing defect counts, density readings, and the inspector's disposition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectorId: reqStr(),
    defectCount: reqInt(),
    densityReading: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueFinishingOrder = defineCreateObjectAction({
  objectType: objFinishingOrder,
  apiName: "issue-finishing-order",
  displayName: "Issue Finishing Order",
  description: "Creates a finishing/binding work order linked to one or more completed print runs, specifying binding type, trim spec, and due date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    bindingType: reqStr(),
    trimSpec: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a new immutable entry to the append-only audit ledger, computing the event hash and payload digest for tamper-evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventHash: reqStr(),
    operatorId: reqStr(),
    eventType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
