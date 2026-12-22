import type { Guide } from "./types";
import {
  meta as tenantScreeningMeta,
  Body as TenantScreeningBody,
} from "./tenant-screening-checklist-nigerian-landlords";
import {
  meta as shortletVsAnnualMeta,
  Body as ShortletVsAnnualBody,
} from "./shortlet-vs-annual-rent-nigeria";
import {
  meta as verifyTitleMeta,
  Body as VerifyTitleBody,
} from "./how-to-verify-land-title-documents-nigeria";
import {
  meta as prepaidMetersMeta,
  Body as PrepaidMetersBody,
} from "./prepaid-electricity-meters-nigeria-tenants-landlords";
import {
  meta as abujaGuideMeta,
  Body as AbujaGuideBody,
} from "./renting-in-abuja-neighbourhood-guide";
import {
  meta as serviceChargeMeta,
  Body as ServiceChargeBody,
} from "./service-charge-in-nigeria-explained";
import {
  meta as inspectionMeta,
  Body as InspectionBody,
} from "./apartment-inspection-checklist-nigeria";
import {
  meta as maintenanceMeta,
  Body as MaintenanceBody,
} from "./how-to-report-rental-maintenance";
import {
  meta as tenancyMeta,
  Body as TenancyBody,
} from "./how-to-write-tenancy-agreement-nigeria";
import {
  meta as cautionMeta,
  Body as CautionBody,
} from "./caution-fee-vs-security-deposit-nigeria";
import {
  meta as collectRentMeta,
  Body as CollectRentBody,
} from "./how-to-collect-rent-online-nigeria";
import {
  meta as evictMeta,
  Body as EvictBody,
} from "./how-to-evict-a-tenant-legally-nigeria";
import {
  meta as rentIncreaseMeta,
  Body as RentIncreaseBody,
} from "./rent-increase-rules-nigeria";
import {
  meta as scamsMeta,
  Body as ScamsBody,
} from "./how-to-avoid-rental-scams-nigeria";
import {
  meta as lagosCostMeta,
  Body as LagosCostBody,
} from "./cost-of-renting-in-lagos";
import {
  meta as agentFeesMeta,
  Body as AgentFeesBody,
} from "./agent-fees-in-nigeria-explained";
import {
  meta as docsMeta,
  Body as DocsBody,
} from "./documents-to-rent-an-apartment-nigeria";
import {
  meta as EarlyRentMeta,
  Body as EarlyRentBody,
} from "./what-happens-when-rent-is-paid-early";

// Newest first. Order here is the order shown on /guides.
export const guides: Guide[] = [
  { meta: tenantScreeningMeta, Body: TenantScreeningBody },
  { meta: shortletVsAnnualMeta, Body: ShortletVsAnnualBody },
  { meta: verifyTitleMeta, Body: VerifyTitleBody },
  { meta: prepaidMetersMeta, Body: PrepaidMetersBody },
  { meta: abujaGuideMeta, Body: AbujaGuideBody },
  { meta: serviceChargeMeta, Body: ServiceChargeBody },
  { meta: inspectionMeta, Body: InspectionBody },
  { meta: maintenanceMeta, Body: MaintenanceBody },
  { meta: EarlyRentMeta, Body: EarlyRentBody },
  { meta: scamsMeta, Body: ScamsBody },
  { meta: lagosCostMeta, Body: LagosCostBody },
  { meta: agentFeesMeta, Body: AgentFeesBody },
  { meta: docsMeta, Body: DocsBody },
  { meta: tenancyMeta, Body: TenancyBody },
  { meta: collectRentMeta, Body: CollectRentBody },
  { meta: evictMeta, Body: EvictBody },
  { meta: cautionMeta, Body: CautionBody },
  { meta: rentIncreaseMeta, Body: RentIncreaseBody },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.meta.slug === slug);
}

export function getRelatedGuides(slug: string, limit = 2): Guide[] {
  const current = getGuide(slug);
  const remaining = guides.filter((g) => g.meta.slug !== slug);
  const sameCategory = current
    ? remaining.filter((g) => g.meta.category === current.meta.category)
    : [];
  const otherCategories = remaining.filter((g) => !sameCategory.includes(g));
  return [...sameCategory, ...otherCategories].slice(0, limit);
}

export type { Guide, GuideMeta } from "./types";
