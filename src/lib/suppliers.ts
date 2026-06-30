export type Supplier = {
  id: string;
  name: string;
  url: string;
  summary: string;
  strengths: string[];
  note: string;
  needsConfirmation?: boolean;
};

export const suppliers: Supplier[] = [
  {
    id: "shore-excursions-group",
    name: "Shore Excursions Group",
    url: "https://www.shoreexcursionsgroup.com/port/sydney-nova-scotia-shore-excursions",
    summary:
      "Third-party marketplace listing Sydney Nova Scotia shore excursions for cruise passengers, including Cabot Trail scenic drives and private sightseeing options.",
    strengths: [
      "Online listing of Sydney Nova Scotia excursion options",
      "Cabot Trail and private Cape Breton options listed",
      "Useful for comparing excursion types before you commit",
    ],
    note:
      "Availability, pricing, and inclusions vary by date and ship. Confirm return-to-ship timing and meeting point before booking.",
  },
  {
    id: "cabot-discovery",
    name: "Cabot Discovery Tours",
    url: "https://www.cabotdiscoverytours.com/shore-excursions",
    summary:
      "Local Cape Breton operator running cruise-timed shore excursions from the Port of Sydney, Nova Scotia, Canada — Mini Cabot Trail, Baddeck-area cultural tours, and private options.",
    strengths: [
      "Pickup and return at Joan Harriss Cruise Pavilion",
      "Tours timed around cruise ship schedules",
      "Shared and private Cabot Trail-style routes",
      "Prices quoted in Canadian dollars",
    ],
    note:
      "Shared tours require a minimum of four passengers; vehicle capacity is typically up to fourteen. Exact route and duration depend on your ship's hours in port.",
  },
  {
    id: "blackwood-tours",
    name: "Blackwood Tours",
    url: "https://blackwoodtours.com/",
    summary:
      "Long-established Cape Breton operator offering cruise ship shore tours from Sydney NS to the Cabot Trail, Fortress of Louisbourg, Baddeck, and Highland Village.",
    strengths: [
      "Pickup and return at Joan Harriss Cruise Pavilion",
      "Cruise-schedule-aware shore tours",
      "Cabot Trail, Louisbourg, and Baddeck/Bell Museum routes listed",
    ],
    note:
      "Listed durations and group sizes on their site should be confirmed for your sailing date. We do not operate these tours — verify availability directly.",
    needsConfirmation: false,
  },
];
