import { collection } from "../config";
import data from "./data.json";

await collection.add({
    ids: data.map((_, i) => `id-${i + 1}`),
    documents: data.map((item) => item.context),
});