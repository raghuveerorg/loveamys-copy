import { BUSINESS } from '@/lib/business';

/**
 * The terms strip that sits under the nav on every page.
 *
 * Was duplicated in page.tsx and ProductPageLayout.tsx, and set as gold text on
 * deep brown — which, stacked under a white nav and above a light hero, read as
 * two separate headers. Now one component, in Sunny Gold with deep brown text
 * (6.22:1), which also puts an accent colour on the page for the first time.
 */
export default function InfoBanner() {
  return (
    <div className="fixed top-[56px] left-0 right-0 z-40 bg-brand-sun text-brand-deep text-xs sm:text-sm font-medium text-center py-1.5 px-4 flex flex-wrap justify-center gap-x-5 gap-y-0.5">
      <span>Made fresh to order &middot; 24-hr notice</span>
      <span>Free delivery above {BUSINESS.delivery.freeAbove}</span>
    </div>
  );
}
