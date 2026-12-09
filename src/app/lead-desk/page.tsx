import Wrapper from "@/layouts/Wrapper";
import LeadDesk from "@/components/lead-desk";

export const metadata = {
  title: "Lead Desk | Horizon Bound Travels",
  description: "Submit qualified travel lead details to Horizon Bound Travels.",
};

const LeadDeskPage = () => {
  return (
    <Wrapper>
      <LeadDesk />
    </Wrapper>
  );
};

export default LeadDeskPage;
