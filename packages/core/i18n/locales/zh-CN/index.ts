/**
 * Simplified Chinese (zh-CN) locale aggregator.
 *
 * All 12 namespaces are now real dictionaries (Phase 2 complete).
 */

import agents from "./agents";
import auth from "./auth";
import common from "./common";
import editor from "./editor";
import errors from "./errors";
import inbox from "./inbox";
import issues from "./issues";
import landing from "./landing";
import layout from "./layout";
import nav from "./nav";
import runtimes from "./runtimes";
import settings from "./settings";

export const zhCN = {
  common,
  nav,
  auth,
  layout,
  issues,
  inbox,
  agents,
  settings,
  runtimes,
  editor,
  landing,
  errors,
};

export default zhCN;
