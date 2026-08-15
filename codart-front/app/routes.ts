import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("sketch/:id", "routes/sketch.$id.tsx")
] satisfies RouteConfig;