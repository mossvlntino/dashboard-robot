/* =========================================================
   ROBOT DATA — ONE BLOCK PER ROBOT
   - id: number
   - status: "green" | "yellow" | "red" (robot header LED)
   - parts: 4 boxes with:
       { job: "<Job No>", plan: <num>, actual: <num>, status: "<led>" }
   Efficiency = (actual / plan) * 100
   ========================================================= */

// ── ROBOT 1 ─────────────────────────────────
const ROBOT_01 = {
  id: 1,
  status: "green",
  parts: [
    { job: "J01-A", plan: 120, actual: 118, status: "green"  },
    { job: "J01-B", plan: 130, actual: 125, status: "green"  },
    { job: "J01-C", plan:  95, actual:  90, status: "yellow" },
    { job: "J01-D", plan:  88, actual:  92, status: "green"  },
  ],
};

// ── ROBOT 2 ─────────────────────────────────
const ROBOT_02 = {
  id: 2,
  status: "green",
  parts: [
    { job: "J02-A", plan: 149, actual: 163, status: "green"  },
    { job: "J02-B", plan: 120, actual: 127, status: "green"  },
    { job: "J02-C", plan: 111, actual: 102, status: "yellow" },
    { job: "J02-D", plan: 131, actual: 111, status: "yellow" },
  ],
};

// ── ROBOT 3 ─────────────────────────────────
const ROBOT_03 = {
  id: 3,
  status: "yellow",
  parts: [
    { job: "J03-A", plan: 138, actual: 127, status: "yellow" },
    { job: "J03-B", plan: 101, actual:  84, status: "yellow" },
    { job: "J03-C", plan: 119, actual: 112, status: "yellow" },
    { job: "J03-D", plan: 124, actual:  98, status: "red"    },
  ],
};

// ── ROBOT 4 ─────────────────────────────────
const ROBOT_04 = {
  id: 4,
  status: "green",
  parts: [
    { job: "J04-A", plan: 129, actual: 123, status: "green"  },
    { job: "J04-B", plan: 160, actual: 143, status: "yellow" },
    { job: "J04-C", plan:  94, actual:  93, status: "green"  },
    { job: "J04-D", plan:  81, actual:  92, status: "green"  },
  ],
};

// ── ROBOT 5 ─────────────────────────────────
const ROBOT_05 = {
  id: 5,
  status: "green",
  parts: [
    { job: "J05-A", plan: 128, actual: 118, status: "yellow" },
    { job: "J05-B", plan: 148, actual: 159, status: "green"  },
    { job: "J05-C", plan:  80, actual:  82, status: "green"  },
    { job: "J05-D", plan:  93, actual:  80, status: "yellow" },
  ],
};

// ── ROBOT 6 ─────────────────────────────────
const ROBOT_06 = {
  id: 6,
  status: "yellow",
  parts: [
    { job: "J06-A", plan: 131, actual: 140, status: "green"  },
    { job: "J06-B", plan: 134, actual: 118, status: "yellow" },
    { job: "J06-C", plan: 127, actual: 101, status: "red"    },
    { job: "J06-D", plan: 133, actual: 149, status: "green"  },
  ],
};

// ── ROBOT 7 ─────────────────────────────────
const ROBOT_07 = {
  id: 7,
  status: "yellow",
  parts: [
    { job: "J07-A", plan:  88, actual:  83, status: "yellow" },
    { job: "J07-B", plan: 112, actual:  86, status: "red"    },
    { job: "J07-C", plan:  95, actual:  77, status: "yellow" },
    { job: "J07-D", plan: 121, actual: 106, status: "yellow" },
  ],
};

// ── ROBOT 8 ─────────────────────────────────
const ROBOT_08 = {
  id: 8,
  status: "green",
  parts: [
    { job: "J08-A", plan: 122, actual: 129, status: "green"  },
    { job: "J08-B", plan: 111, actual: 117, status: "green"  },
    { job: "J08-C", plan: 121, actual: 104, status: "yellow" },
    { job: "J08-D", plan: 139, actual: 135, status: "green"  },
  ],
};

// ── ROBOT 9 ─────────────────────────────────
const ROBOT_09 = {
  id: 9,
  status: "green",
  parts: [
    { job: "J09-A", plan: 146, actual: 139, status: "green"  },
    { job: "J09-B", plan: 130, actual: 118, status: "yellow" },
    { job: "J09-C", plan: 145, actual: 144, status: "green"  },
    { job: "J09-D", plan: 140, actual: 155, status: "green"  },
  ],
};

// ── ROBOT 10 ────────────────────────────────
const ROBOT_10 = {
  id: 10,
  status: "green",
  parts: [
    { job: "J10-A", plan: 115, actual: 107, status: "yellow" },
    { job: "J10-B", plan: 157, actual: 154, status: "green"  },
    { job: "J10-C", plan:  84, actual:  85, status: "green"  },
    { job: "J10-D", plan:  99, actual: 103, status: "green"  },
  ],
};

// ── ROBOT 11 ────────────────────────────────
const ROBOT_11 = {
  id: 11,
  status: "yellow",
  parts: [
    { job: "J11-A", plan: 136, actual: 134, status: "green"  },
    { job: "J11-B", plan: 130, actual: 135, status: "green"  },
    { job: "J11-C", plan:  99, actual: 118, status: "green"  },
    { job: "J11-D", plan:  94, actual: 103, status: "green"  },
  ],
};

// ── ROBOT 12 (PAGE 2) ───────────────────────
const ROBOT_12 = {
  id: 12,
  status: "red",
  parts: [
    { job: "J12-A", plan: 121, actual: 118, status: "green"  },
    { job: "J12-B", plan: 132, actual: 136, status: "green"  },
    { job: "J12-C", plan:  94, actual: 100, status: "green"  },
    { job: "J12-D", plan:  80, actual:  74, status: "yellow" },
  ],
};

// ── ROBOT 13 ────────────────────────────────
const ROBOT_13 = {
  id: 13,
  status: "green",
  parts: [
    { job: "J13-A", plan: 101, actual:  99, status: "green"  },
    { job: "J13-B", plan: 127, actual: 113, status: "yellow" },
    { job: "J13-C", plan:  89, actual:  99, status: "green"  },
    { job: "J13-D", plan: 120, actual: 118, status: "green"  },
  ],
};

// ── ROBOT 14 ────────────────────────────────
const ROBOT_14 = {
  id: 14,
  status: "yellow",
  parts: [
    { job: "J14-A", plan: 135, actual: 149, status: "green"  },
    { job: "J14-B", plan:  83, actual:  68, status: "yellow" },
    { job: "J14-C", plan: 125, actual: 130, status: "green"  },
    { job: "J14-D", plan: 118, actual: 116, status: "green"  },
  ],
};

// ── ROBOT 15 ────────────────────────────────
const ROBOT_15 = {
  id: 15,
  status: "green",
  parts: [
    { job: "J15-A", plan: 118, actual: 124, status: "green"  },
    { job: "J15-B", plan:  84, actual:  93, status: "green"  },
    { job: "J15-C", plan:  88, actual:  69, status: "red"    },
    { job: "J15-D", plan: 110, actual:  97, status: "yellow" },
  ],
};

// ── ROBOT 16 ────────────────────────────────
const ROBOT_16 = {
  id: 16,
  status: "green",
  parts: [
    { job: "J16-A", plan: 128, actual: 132, status: "green"  },
    { job: "J16-B", plan: 101, actual:  96, status: "green"  },
    { job: "J16-C", plan:  93, actual:  95, status: "green"  },
    { job: "J16-D", plan: 121, actual: 124, status: "green"  },
  ],
};

// ── ROBOT 17 ────────────────────────────────
const ROBOT_17 = {
  id: 17,
  status: "yellow",
  parts: [
    { job: "J17-A", plan:  93, actual:  90, status: "green"  },
    { job: "J17-B", plan: 113, actual: 123, status: "green"  },
    { job: "J17-C", plan: 109, actual:  87, status: "red"    },
    { job: "J17-D", plan:  96, actual:  99, status: "green"  },
  ],
};

// ── ROBOT 18 ────────────────────────────────
const ROBOT_18 = {
  id: 18,
  status: "yellow",
  parts: [
    { job: "J18-A", plan: 107, actual:  94, status: "yellow" },
    { job: "J18-B", plan:  96, actual:  85, status: "yellow" },
    { job: "J18-C", plan:  91, actual:  93, status: "green"  },
    { job: "J18-D", plan: 116, actual: 111, status: "green"  },
  ],
};

// ── ROBOT 19 ────────────────────────────────
const ROBOT_19 = {
  id: 19,
  status: "green",
  parts: [
    { job: "J19-A", plan: 145, actual: 153, status: "green"  },
    { job: "J19-B", plan: 119, actual: 128, status: "green"  },
    { job: "J19-C", plan:  87, actual:  75, status: "yellow" },
    { job: "J19-D", plan: 110, actual: 120, status: "green"  },
  ],
};

// ── ROBOT 20 ────────────────────────────────
const ROBOT_20 = {
  id: 20,
  status: "green",
  parts: [
    { job: "J20-A", plan: 100, actual:  80, status: "yellow" },
    { job: "J20-B", plan:  81, actual:  85, status: "green"  },
    { job: "J20-C", plan: 156, actual: 152, status: "green"  },
    { job: "J20-D", plan: 111, actual: 104, status: "yellow" },
  ],
};

// ── ROBOT 21 ────────────────────────────────
const ROBOT_21 = {
  id: 21,
  status: "yellow",
  parts: [
    { job: "J21-A", plan:  99, actual: 106, status: "green"  },
    { job: "J21-B", plan: 143, actual: 136, status: "green"  },
    { job: "J21-C", plan: 135, actual: 140, status: "green"  },
    { job: "J21-D", plan: 120, actual: 118, status: "green"  },
  ],
};

/* Master list (in order) */
const ROBOTS = [
  ROBOT_01, ROBOT_02, ROBOT_03, ROBOT_04, ROBOT_05, ROBOT_06,
  ROBOT_07, ROBOT_08, ROBOT_09, ROBOT_10, ROBOT_11,
  ROBOT_12, ROBOT_13, ROBOT_14, ROBOT_15, ROBOT_16, ROBOT_17,
  ROBOT_18, ROBOT_19, ROBOT_20, ROBOT_21
];
