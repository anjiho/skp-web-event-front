import { createRouter /*, createWebHistory*/, createWebHashHistory } from "vue-router";

import Home from "@/veiws/Home";
import Basic from "@/veiws/Basic";
import Mission from "@/veiws/Mission";
import Bridge from "@/veiws/Bridge";
import IsMission from "@/veiws/IsMission";
import DragNDrop from "@/veiws/DragNDrop";
import JsonEditor from "@/veiws/JsonEditor";
import Landing from "@/veiws/Landing";
import SampleLanding from "../veiws/SampleLanding";
import PhotoBox from "@/veiws/PhotoBox";
import ImgTracking from "@/veiws/ImgTracking";
import DocentBasic from "@/veiws/DocentBasic";
import Starbucks from "@/veiws/Starbucks";
import PhotoCard from "@/veiws/PhotoCard";

export const routes = [
  { path: "/", component: Landing, name: "Landing" },
  { path: "/home", component: Home, name: "Home" },
  { path: "/basic", component: Basic, name: "Object Basic" },
  { path: "/mission", component: Mission, name: "Mission" },
  { path: "/bridge", component: Bridge, name: "Bridge" },
  { path: "/is-mission", component: IsMission, name: "Scanning Mission" },
  { path: "/drag-n-drop", component: DragNDrop, name: "Drag And Drop" },
  { path: "/json-editor/", component: JsonEditor, name: "Json Editor" },
  { path: "/photo-box", component: PhotoBox, name: "PhotoBox" },
  { path: "/img-tracking", component: ImgTracking, name: "ImgTracking" },
  { path: "/docent-basic", component: DocentBasic, name: "DocentBasic" },
  { path: "/sample-landing", component: SampleLanding, name: "SampleLanding" },
  { path: "/starbucks", component: Starbucks, name: "Starbucks" },
  { path: "/photocard", component: PhotoCard, name: "PhotoCard" },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
