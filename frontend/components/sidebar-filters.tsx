import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo1 from "@/public/Icons/logo.png";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function SidebarFilters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const params = new URLSearchParams(searchParams);

  const handleFilterChange = (filterType, value) => {
    if (params.get(filterType) === value) {
      params.delete(filterType);
    } else {
      params.set(filterType, value);
    }
    replace(`${pathname}?${params.toString()}`);
  };

  const filterProps = [
    {
      name: "Type",
      path: "type",
      values: ["Buy", "Sell"],
    },
    {
      name: "City",
      path: "city",
      values: ["Bangalore", "Mumbai", "Kochi"],
    },
    {
      name: "Property type",
      path: "property_type",
      values: ["Apartment", "House", "Individual"],
    },
    {
      name: "Min Price",
      path: "cost_min",
      values: ["0", "50,000", "1,00,000", "2,00,000", "5,00,000"],
    },
    {
      name: "Max Price",
      path: "cost_max",
      values: ["1,00,000", "2,00,000", "5,00,000", "10,00,000", "20,00,000"],
    },
    {
      name: "Bed",
      path: "bed",
      values: ["1", "2", "3", "4"],
    },
  ];

  return (
    <div className="flex md:hidden min-h-screen w-full">
      <aside className="bg-background w-full flex flex-col gap-6">
        <Link href="/">
          <div className="w-full object-fit justify-center items-center h-20 flex flex-row">
            <Image className=" h-full object-contain" src={logo1} alt="logo1" />
          </div>
        </Link>

        <Accordion type="single" collapsible>
          {filterProps.map((filter, index) => (
            <AccordionItem key={index} value={filter.path}>
              <AccordionTrigger className="text-base font-medium">
                {filter.name}
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-2 text-sm">
                  {filter.values.map((value, idx) => (
                    <Label
                      key={idx}
                      className="flex items-center gap-2 font-normal"
                      onClick={() => handleFilterChange(filter.path, value)}
                    >
                      <Checkbox
                        checked={params.get(filter.path) === value}
                        readOnly
                      />
                      {value}
                    </Label>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}

          <AccordionItem value="map">
            <AccordionTrigger className="text-base font-medium">
              Map
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid gap-2 text-sm">
                <Button variant="outline" className="w-full">
                  <MapIcon className="w-4 h-4 mr-2" />
                  View on Map
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </aside>
      <main className="flex-1" />
    </div>
  );
}

function MapIcon(props: { className: string }) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <path d="M15 5.764v15" />
      <path d="M9 3.236v15" />
    </svg>
  );
}



// import { Input } from "@/components/ui/input";
// import Image from "next/image";
// import logo1 from "@/public/Icons/logo.png";
// import {
//   Accordion,
//   AccordionItem,
//   AccordionTrigger,
//   AccordionContent,
// } from "@/components/ui/accordion";
// import Link from "next/link";
// import { Label } from "@/components/ui/label";
// import { Checkbox } from "@/components/ui/checkbox";
// import {
//   Select,
//   SelectTrigger,
//   SelectValue,
//   SelectContent,
//   SelectItem,
// } from "@/components/ui/select";
// import { Button } from "@/components/ui/button";

// export function SidebarFilters() {
//   return (
//     <div className="flex md:hidden min-h-screen w-full">
//       <aside className="bg-background  w-full flex flex-col gap-6">
//         <Link href="/">
//           <div className="w-full object-fit justify-center items-center  h-20 flex flex-row">
//             <Image className=" h-full object-contain" src={logo1} alt="logo1" />
//           </div>
//         </Link>

//         <Accordion type="single" collapsible>
//           <AccordionItem value="all">
//             <AccordionTrigger className="text-base font-medium">
//               All
//             </AccordionTrigger>
//             <AccordionContent>
//               <div className="grid gap-2 text-sm">
//                 <Link
//                   href="#"
//                   className="hover:bg-muted/50 px-2 py-1 rounded"
//                   prefetch={false}
//                 >
//                   All Properties
//                 </Link>
//               </div>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="buy">
//             <AccordionTrigger className="text-base font-medium">
//               Buy
//             </AccordionTrigger>
//             <AccordionContent>
//               <div className="grid gap-2 text-sm">
//                 <Link
//                   href="#"
//                   className="hover:bg-muted/50 px-2 py-1 rounded"
//                   prefetch={false}
//                 >
//                   Apartments
//                 </Link>
//                 <Link
//                   href="#"
//                   className="hover:bg-muted/50 px-2 py-1 rounded"
//                   prefetch={false}
//                 >
//                   Houses
//                 </Link>
//                 <Link
//                   href="#"
//                   className="hover:bg-muted/50 px-2 py-1 rounded"
//                   prefetch={false}
//                 >
//                   Plots
//                 </Link>
//               </div>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="location">
//             <AccordionTrigger className="text-base font-medium">
//               Location
//             </AccordionTrigger>
//             <AccordionContent>
//               <div className="grid gap-2 text-sm">
//                 <Link
//                   href="#"
//                   className="hover:bg-muted/50 px-2 py-1 rounded"
//                   prefetch={false}
//                 >
//                   Bangalore
//                 </Link>
//                 <Link
//                   href="#"
//                   className="hover:bg-muted/50 px-2 py-1 rounded"
//                   prefetch={false}
//                 >
//                   Mumbai
//                 </Link>
//                 <Link
//                   href="#"
//                   className="hover:bg-muted/50 px-2 py-1 rounded"
//                   prefetch={false}
//                 >
//                   Delhi
//                 </Link>
//               </div>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="property-type">
//             <AccordionTrigger className="text-base font-medium">
//               Property Type
//             </AccordionTrigger>
//             <AccordionContent>
//               <div className="grid gap-2 text-sm">
//                 <Label className="flex items-center gap-2 font-normal">
//                   <Checkbox id="property-type-apartment" /> Apartment
//                 </Label>
//                 <Label className="flex items-center gap-2 font-normal">
//                   <Checkbox id="property-type-house" /> House
//                 </Label>
//                 <Label className="flex items-center gap-2 font-normal">
//                   <Checkbox id="property-type-plot" /> Plot
//                 </Label>
//               </div>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="price">
//             <AccordionTrigger className="text-base font-medium">
//               Price
//             </AccordionTrigger>
//             <AccordionContent>
//               <div className="grid gap-4 text-sm">
//                 <div className="grid gap-2">
//                   <Label htmlFor="price-min" className="font-normal">
//                     Min Price
//                   </Label>
//                   <Select defaultValue="0">
//                     <SelectTrigger className="w-full">
//                       <SelectValue placeholder="Select" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white">
//                       <SelectItem value="0">₹0</SelectItem>
//                       <SelectItem value="50000">₹50,000</SelectItem>
//                       <SelectItem value="100000">₹1,00,000</SelectItem>
//                       <SelectItem value="200000">₹2,00,000</SelectItem>
//                       <SelectItem value="500000">₹5,00,000</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="grid gap-2">
//                   <Label htmlFor="price-max" className="font-normal">
//                     Max Price
//                   </Label>
//                   <Select defaultValue="1000000">
//                     <SelectTrigger className="w-full">
//                       <SelectValue placeholder="Select" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white">
//                       <SelectItem value="100000">₹1,00,000</SelectItem>
//                       <SelectItem value="200000">₹2,00,000</SelectItem>
//                       <SelectItem value="500000">₹5,00,000</SelectItem>
//                       <SelectItem value="1000000">₹10,00,000</SelectItem>
//                       <SelectItem value="2000000">₹20,00,000</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="bedrooms">
//             <AccordionTrigger className="text-base font-medium">
//               Bedrooms
//             </AccordionTrigger>
//             <AccordionContent>
//               <div className="grid gap-2 text-sm">
//                 <Label className="flex items-center gap-2 font-normal">
//                   <Checkbox id="bedrooms-1" /> 1 BHK
//                 </Label>
//                 <Label className="flex items-center gap-2 font-normal">
//                   <Checkbox id="bedrooms-2" /> 2 BHK
//                 </Label>
//                 <Label className="flex items-center gap-2 font-normal">
//                   <Checkbox id="bedrooms-3" /> 3 BHK
//                 </Label>
//                 <Label className="flex items-center gap-2 font-normal">
//                   <Checkbox id="bedrooms-4" /> 4+ BHK
//                 </Label>
//               </div>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="map">
//             <AccordionTrigger className="text-base font-medium">
//               Map
//             </AccordionTrigger>
//             <AccordionContent>
//               <div className="grid gap-2 text-sm">
//                 <Button variant="outline" className="w-full">
//                   <MapIcon className="w-4 h-4 mr-2" />
//                   View on Map
//                 </Button>
//               </div>
//             </AccordionContent>
//           </AccordionItem>
//         </Accordion>
//       </aside>
//       <main className="flex-1" />
//     </div>
//   );
// }

// function MapIcon(props: { className: string }) {
//   return (
//     <svg
//       {...props}
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
//       <path d="M15 5.764v15" />
//       <path d="M9 3.236v15" />
//     </svg>
//   );
// }

// function SearchIcon(props: { className: string }) {
//   return (
//     <svg
//       {...props}
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <circle cx="11" cy="11" r="8" />
//       <path d="m21 21-4.3-4.3" />
//     </svg>
//   );
// }
