import Wrapper from "@/layouts/Wrapper";
import LeadDesk from "@/components/lead-desk";

export const metadata = {
  title: "Sell Travel Leads | Horizon Bound Travels",
  description: "Submit qualified travel lead details to Horizon Bound Travels.",
};

const page = () => {
  return (
    <Wrapper>
      <LeadDesk />
    </Wrapper>
  );
};

export default page;
