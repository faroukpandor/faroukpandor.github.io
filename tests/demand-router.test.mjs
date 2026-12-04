import test from 'node:test';
import assert from 'node:assert/strict';
import { qualifyAndRouteDemand } from '../assets/js/demand-router.mjs';

test('routes digital website health work to Mokoro without claiming client ownership', () => {
  const res = qualifyAndRouteDemand({
    need: 'A business problem or workflow',
    requirement: 'Need website audit and broken enquiry form check on SME site',
    location: 'Gaborone, Botswana',
    timing: 'This week',
  });

  assert.equal(res.destination.id, 'MOKORO');
  assert.equal(res.confidence, 'QUALIFIED-FOR-TRIAGE');
  assert.equal(res.handoff_package.ownership_status, 'FAROUK-OWNED');
});

test('never forces routing when requirement detail is insufficient', () => {
  const res = qualifyAndRouteDemand({
    need: 'Buy or source something',
    requirement: 'Need price',
    location: '',
    timing: '',
  });
  assert.equal(res.destination.id, 'CLARIFY');
  assert.equal(res.confidence, 'NEEDS-CLARIFICATION');
  assert.ok(res.missing_fields.length >= 2);
});

test('enforces employer/client boundary segregation and regulated specialist referral', () => {
  const emp = qualifyAndRouteDemand({
    need: 'Business help',
    requirement: 'White City Discount POS and VAT margin reconciliation',
    location: 'Gaborone',
    timing: 'This month',
    is_client_or_employer_asset: true,
    is_employer_owned: true,
  });
  assert.equal(emp.destination.id, 'CLIENT_BOUNDARY');
  assert.equal(emp.handoff_package.ownership_status, 'EMPLOYER-OWNED');

  const reg = qualifyAndRouteDemand({
    need: 'Service or specialist',
    requirement: 'Need clinical veterinary diagnosis and prescription for herd',
    location: 'Lobatse',
    timing: 'Urgent',
  });
  assert.equal(reg.destination.id, 'PROVIDER_NETWORK');
  assert.equal(reg.commercial_mode, 'COORDINATED-REFERRAL');
});

