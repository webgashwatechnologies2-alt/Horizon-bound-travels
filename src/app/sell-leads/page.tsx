import Wrapper from "@/layouts/Wrapper";
import SellLeads from "@/components/sell-leads";

export const metadata = {
  title: "Sell Travel Leads | Horizon Bound Travels",
  description: "Submit qualified travel lead details to Horizon Bound Travels.",
};

const page = () => {
  return (
    <Wrapper>
      <SellLeads />
    </Wrapper>
  );
};

export default page;
