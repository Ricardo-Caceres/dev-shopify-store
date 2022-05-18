import '../../styles/templates/page.scss';
import '../../styles/templates/page.membership.scss';
import '../partials/programSummary';
import { load } from '../utilities/vue';
import MembershipTier from '../instances/MembershipTier';

load({
  membershipTier: () => Promise.resolve(MembershipTier),
});
