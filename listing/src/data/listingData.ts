import rawData from "./etsy.json";
import type { Listings } from "../types";


const listingData: Listings = JSON.parse(JSON.stringify(rawData));

export default listingData;
