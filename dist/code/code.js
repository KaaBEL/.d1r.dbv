//@ts-check
/// <reference path="./defs.d.ts" />
"use strict";
/** @readonly */
var version_code_js = "v.0.2.50";
/** 3h_  @TODO check @see {Ship.VERSION}  Read FUN FACTS below: */
// NOTE: 3 options to modify and/or contribute are:
// A) download and edit source files localy
// B) create chrome extensions with custom modifications for live page
// C) pull requests contribuition to main repo on github
// NOTE: You can also use this regExp /\n( *//|[\s/*]*\*| *@see)[^\n]+/g
//   for finding deleting almost all comments and ts from sourcecode
var OP = Object.prototype.hasOwnProperty,
  /** @typedef {{[K in string|number|symbol]?:unknown}} safe */
  /** @type {()=>safe} should be safe with safe type */
  OC = function () {
    return {};
  };
if (typeof F != "function" || typeof UDF != "undefined")
  /** @readonly */
  var F = function () {},
    /** @readonly */
    UDF = void 0;
// inheritance's gonna go brrrrrrrrrrrrrrrr (taken standard ES5 extending)
/** @param {Function} _new_class @param {Function} _super */
function __extends(_new_class, _super) {
  function __() {
    // this can be omitted
    this.constructor = _super;
  }
  __.prototype = _super.prototype;
  _new_class.prototype = new __();
}
/** @template {any} T @param {T} val @returns {()=>T} */
function __private(val) {
  return function () {
    return val;
  };
}
/** @param {string} s best function ever, I should use this */
function er(s) {
  throw new Error(s);
  return s;
}

Array.last = function (array) {
  return array[array.length - 1];
};

//@ts-expect-error
if (typeof Initial != "function")
  var Initial = function () {
    throw new TypeError("Illegal constructor");
    this.data = null;
  };

/**
 * @typedef {[number,number,number]} SizeXYZ
 * @typedef {number|[number,number]} UseData
 * @typedef {{type:string,usage?:UseData,force?:number,
 * storage?:number,capacity?:number,value?:number}[]} ResourceData
 * @typedef BlockData
 * @property {number} id numerical DBVE ID, usually ordered by category
 * @property {number} [weight] block mass in games units
 * @property {number} [strength] block integrity/health in games units
 * @property {number} [cost] price in games units
 * @property {UseData} [energy_use] db usage per second or stated amount
 * @property {number} [energy_store] db capacity for electric energy
 * @property {UseData} [fuel_use]
 * @property {number} [fuel_store]
 * @property {UseData} [cargo_use]
 * @property {number} [cargo_store]
 * @property {number[]} [draw] DR rendering data
 * @property {number} [now] alternative ID for ordering in inv./categories
 * @property {ShortDef|SizeDef} [bitmap] atlas data per blok,
 * used to determin block size (Block.Size) and other
 * @property {string} [editor] MS part's Editor Name
 * @property {string} [old]
 * @property {string} [new]
 * @property {SizeXYZ} [box3d] DR 0.3+ box3d size of nonscalable blocks
 * @property {string} [manufacturer] db block manufacturer
 * @property {ResourceData} [resources] newer productoin/usage
 * @property {ResourceData[]} [recepies] newer productoin/usage
 * @see {Block.ID} @see {Block.NAME} @see {Block.WEIGHT} @see {Block.STRENGTH}
 * @see {Block.COST} @see {Color.NOW} @see {Block.Size.VALUE} @see {Block.OLD}
 * @see {Block.BOX3D} @see {Block.RESOURCES}} @see {Block.TITLE}
 * @typedef {{id:number,weight?:number,strength?:number,cost?:number,
 * energy_use?:number|number[],energy_store?:number,
 * fuel_use?:number|number[],fuel_store?:number,cargo_use?:number|
 * number[],cargo_store?:number,draw?:number[],now?:number,
 * bitmap:number|(number|string)[],box3d?:SizeXYZ,manufacturer?:string,
 * resources?:ResourceData,recepies?:ResourceData[]}} BlockDataSimple
 */
var Data = (function () {
  /** @TODO fix string/number access of generated ids, names */
  /** @typedef {{colors:typeof colors,blocks:typeof blocks}} DataData */
  /** @typedef {typeof Data.db1BuildDataOptions} db1DataOptions */
  /** @typedef {never} Data @returns {never} */
  function Data() {
    throw new TypeError("Illegal constructor");
  }
  /** Changing original values for color IDs breaks rendering and Commands
   * tab, newer property "now" is used for consistent order with games */
  var colors =
    /** @type {const} */
    ({"White": 0, "Light Gray": 1, "Dark Gray": 2, "Black": 3,
    "Yellow": 4, "Orange": 5, "Red": 6, "Wine": 7, "Pink": 8,
    "Purple": 9, "Light Blue": 10, "Dark Blue": 11, "Navy": 12,
    "Lime": 13, "Green": 14, "Fuel": 15, "Yellow Hazard Stripes": 16,
    "Red Hazard Stripes": 17, "White Hazard Stripes": 18,
    "Festive Red": 19, "Festive Green": 20, "Teal": {id: 29, now: 21},
    "Magneta": {id: 30, now: 22}, "Station Floor 2": {id: 25, now: 29},
    "Station Floor 1": {id: 24, now: 30}, "Station Floor 0": {id: 23,
    now: 31}, "Gonb": {id: 28, now: 62}, "BREAD": {id: 21, now: 63},
    "Wood": {id: 26, now: 64}, "Festive Duck": {id: 27, now: 65},
    "Container": {now: 66}, "[custom color]": {id: 22, now: 127}});
  Data.paths = [
    ["m,hv", 8, -8, -16, 32], ["m,hv", -8, -8, 16, 32], ["m,hv", -8, 8, 16,
    -16], ["m,hvh", -8, -8, 16, 16, -16], ["m,hvh", -8, -8, 16, 32, -16],
    ["m,hv", 8, -8, -16, 16], ["m,hv", -8, -8, 16, 16], ["m,vhvh", 8, 0, -8,
    -16, 16, 8], ["m,vhvh", -8, 0, -8, 16, 16, -8], ["m,vhvh", -8, 0, 8, 16,
    -16, -8], ["m,vhvh", 8, 8, -16, -16, 32, 8], ["m,vhvh", -8, 8, -16, 16,
    32, -8], ["m,hvhm,hvh", -8, -8, 16, 3, -16, 0, 10, 16, 3, -16],
    ["m,hvhm,", -8, -5, 16, 10, -16, 4, -8], ["vhvhvhvhvhvm,vhvhvhvhvhvh",
    5, 1, -2, 1, 2, 1, -5, -1, 2, -1, -2, 3, 1, 1, 2, 1, -2, 3, 3, -1, -2,
    -1, 2, -3, -3], ["m,", -4, -3], ["vhvhvhvhvhvhm,hvhvhvhvhvh", 4, 2, 1,
    -2, 1, 3, -3, -2, -1, 2, -1, -3, 4, 4, 1, -2, 1, 2, 1, -5, -1, 2, -1,
    -2, -1], ["m,vl,hl,vl,hm,", -8, 6, -12, 2, -2, 12, 2, 2, 12, -2, 2, -12,
    1, -5], ["vhvm,vhvm,vhvm,vhv", 2, 10, -2, 0, -1, -2, -10, 2, 0, -5, 2,
    10, -2, 0, -1, -1, -10, 1], ["m,", -5, 3], ["m,hvhm,", -8, -8, 16, 16,
    -16, 0, -8], ["c, , ,c, , ,c, , ,c, , ,", 0, -4.18, 3.81, -8, 8, -8,
    4.18, 0, 8, 3.81, 8, 8, 0, 4.18, -3.81, 8, -8, 8, -4.18, 0, -8, -3.81,
    -8, -8], ["m,", -8, 0], ["hvhv", 8, 8, -16, -8], ["hl,hl,", -6, -2, -8,
    16, -2, 8], ["m,hl,h", 6, -8, -12, -2, -16, 16], ["m,hvhl,", -24, -24,
    32, 64, -16, 16, -32, 0], ["m,hl,z", -40, -24, 16, -8, 24, 0],
    ["m,l,l,l,", -24, -24, 32, 32, -16, 32, -24, -40, 0], ["m,vhm,vh", -24,
    8, 32, 16, 32, -32, 32, -16, 0], ["m,vl,vm,vl,v", -24, 8, -32, 16, 24,
    40, 16, 0, -40, 16, -24, 32, 0], ["m,hl,vhv", -24, -24, 48, -16, 24, 40,
    -16, -40, 0], ["m,hl,h", -24, -8, 48, -16, 16, -16, 0], ["m,vl,vm,vl,v",
    8, 40, -32, 16, -16, 32, -48, 0, -32, 16, 16, 32], ["m,hvh", -24, -24,
    48, 64, -48, 0], ["m,hl,vhv", -8, -40, 16, 16, 16, 32, -48, -32, 0],
    ["m,hvh", -8, -24, 16, 48, -16], ["m,vl,", 8, 24, -16, 32, -16],
    ["m,hvl,", 8, -24, 32, 16, -32, 16], ["m,vl,m,hv", -24, 24, -16, 16, 16,
    16, 0, 16, -16], ["m,", 0, 16], ["m,vl,m,l,v", -24, -8, 16, 16, 16, 16,
    0, 16, -16, -16], ["m,vl,hl,v", -24, -24, 16, 16, 32, 16, 16, -32, -16],
    ["m,hvm,vh", -40, 24, 32, -16, 0, -16, -16, -32], ["m,l,vl,", -40, 24,
    32, -16, -16, -32, -16], ["m,vhv", -24, -24, 48, 48, -48]
  ];
  Data.groups = [
    "[[14,15],255,187,132,[14,13],255,215,175,[12],128,128,128,1,0]", "[[" +
    "16,15],255,187,132,[16,13],255,215,175,[12],128,128,128,3,0]", "[[16" +
    ",15],255,187,132,[16,13],255,215,175,[12],128,128,128,0,0]", "[[18,1" +
    "9],64,64,64,[18,17],128,128,128,0,0]", "[[14,15],255,187,132,[14,13]" +
    ",255,215,175,[12],128,128,128,0,0]", "[[3],96,96,96,0,0]", "[[21,22]" +
    ",32,32,32,[21,20],96,96,96,0,0]", "[[24],32,32,32,[23],96,96,96,0,0]",
    "[[25],32,32,32,[3],96,96,96,0,0]", "[[28],29,0,0,[27],18,0,0,[26],12" +
    "8,128,128,2,1]", "[[31],29,0,0,[30],21,0,0,[29],128,128,128,0,0]", "" +
    "[[33],29,0,0,[4,40],21,0,0,[32],128,128,128,2,0]", "[[34],128,128,12" +
    "8,0,0]", "[[35],128,128,128,0,0]", "[[3],128,128,128,0,0]", "[[5],12" +
    "8,128,128,0,0]", "[[6],128,128,128,0,0]", "[[2],128,128,128,0,0]", "" +
    "[[8],128,128,128,0,0]", "[[9],128,128,128,0,0]", "[[0],128,128,128,0" +
    ",0]", "[[1],128,128,128,0,0]", "[[7],128,128,128,0,0]", "[[10],128,1" +
    "28,128,0,0]", "[[4],128,128,128,0,0]", "[[11],128,128,128,0,0]", "[[" +
    "38],29,0,0,[37],18,0,0,[36],128,128,128,0,0]", "[[42],29,0,0,[41],18" +
    ",0,0,[39],128,128,128,0,0]", "[[44],29,0,0,[43],18,0,0,[36],128,128," +
    "128,1,0]", "[[45],128,128,128,0,0]", "[[45,40],128,128,128,2,0]", "[" +
    "[10],0,0,128,0,0]", "[[11],0,0,128,0,0]", "[[9],0,0,128,0,0]", "[[4]" +
    ",128,0,0,0,0]", "[[3],128,0,0,0,0]", "[[28],0,29,0,[27],0,18,0,[26]," +
    "96,164,96,2,1]"
  ];
  // #data.xmltodbve v.0.2.27 was used to show ts errors where block IDs
  // were missing (case of new blocks), but still can be tested in browser

  // search / ?([^]{20,74}[,{;]) ?/ replace "  $1\n "
  // search /\["\d+ \d+"\]|"\d+ \d+"/ replace <number with texture index>
  /** for other unlisted block properties check their at place definition
   * data @see {Logic.VALUE} @see {Color.getDefault} @see {Block.db1ToDb3}
   * @see {Block.Mirror.VALUE} @see {Block.Properties.VALUE}
   * @see {Block.Box2d.VALUE} @see {Ship.Grid.VALUE}
   * @see {Editor.imgOverlay} @see {Editor.imgMask.src} @see {imgColor} */
  var blocks =
    /** @type {const} @satisfies {{[key:string]:BlockData}} */
    ({block: {id: 0, draw: [14, 14, 14, 14, 14, 14]},
    wedge: {id: 1, draw: [15, 14, 14, 15, 14, 14]},
    wedge_1x2: {id: 2, draw: [20, 24, 5, 20, 24, 5]},
    pyramid: {id: 3, draw: [15, 16, 17, 15, 16, 17]},
    pyramid_1x2: {id: 4, draw: [20, 21, 17, 20, 21, 17]},
    inverse_pyramid: {id: 5, draw: [22, 18, 19, 14, 14, 14]},
    inverse_pyramid_1x2: {id: 6, draw: [23, 25, 19, 24, 24, 14]},
    hydrogen_tank_small: {id: 7, draw: [0, 3, 4, 1, 3, 2]},
    rcs_rocket_thruster_small: {id: 8, draw: [7, 7, 5, 7, 7, 6]},
    rocket_thruster_small: {id: 9, draw: [8, 8, 5, 8, 8, 6]},
    cockpit_fighter: {id: 10, draw: [9, 10, 11, 9, 12, 13]},
    cockpit_cruiser: {id: 11, draw: [26, 27, 28, 26, 29, 30]},
    dr0_3cube: {id: 32},
    dr0_3wedge: {id: 33},
    dr0_3pyr: {id: 34},
    dr0_3inv_pyr: {id: 35},
    dr0_3pilot_seat: {id: 36},
    dr0_3thruster: {id: 37, box3d: [.25, .25, .25]},
    dr0_3re_wh: {id: 38},
    dr0_3window: {id: 39},
    dr0_3wedge_window: {id: 40},
    dr0_3pyr_window: {id: 41},
    dr0_3door: {id: 42},
    dr0_3plate: {id: 43},
    dr0_3wedge_plate: {id: 44},
    dr0_3light: {id: 45},
    dr0_3air_vent: {id: 46},
    dr0_3airlock_controller: {id: 47},
    dr0_3oxygen_refill_station: {id: 48},
    dr0_3sm_hy_thr: {id: 49, box3d: [.75, .75, 1.75]},
    dr0_3me_hy_thr: {id: 50, box3d: [1.25, 1.25, 2.75]},
    dr0_3lg_hy_thr: {id: 51, box3d: [1.75, 1.75, 3.75]},
    dr0_3hy_tank: {id: 52},
    __unknown__: {id: 511, bitmap: ["111,2905"]},
    Core: {id: 690, weight: 2, strength: 10, cost: -1, cargo_store: 5,
    bitmap: 128}, Block: {id: 691, weight: 1, strength: 10, cost: 100,
    bitmap: 52}, Wedge: {id: 692, weight: 0.5, strength: 5, cost: 100,
    bitmap: 53}, "Wedge 1x2": {id: 693, weight: 1, strength: 10, cost: 100,
    bitmap: [54, 1, 2]}, "Wedge 1x4": {id: 694, weight: 2, strength: 20,
    cost: 100, bitmap: [55, 1, 4]}, Pyramid: {id: 695, weight: .5, strength: 5,
    cost: 100, bitmap: 56}, Slab: {id: 696, weight: .5, strength: 5,
    cost: 100, bitmap: [57, 1, .5]}, "Smooth Corner": {id: 697, weight: .5,
    strength: 10, cost: 100, bitmap: 60}, "Smooth Corner 1x2": {id: 698,
    weight: 1, strength: 10, cost: 100, bitmap: [61, 1, 2]},
    "Smooth Corner 1x4": {id: 699, weight: 2, strength: 20, cost: 100,
    bitmap: [71, 1, 4]}, Struct: {id: 700, weight: .5, strength: 5, cost: 100,
    bitmap: 35}, "Glass Block": {id: 701, weight: 1, strength: 1, cost: 100,
    bitmap: 150}, "Glass Wedge": {id: 702, weight: .5, strength: .5,
    cost: 100, bitmap: 151}, "Slab Wedge": {id: 703, weight: .5, strength: 5,
    cost: 100, bitmap: [62, 1, .5]}, "Tiny Hydrogen Thruster": {id: 738,
    weight: .5, strength: 2.5, cost: 100, fuel_use: 175, bitmap: [8, .5, .5]},
    "Small Hydrogen Thruster": {id: 739, weight: 2, strength: 10, cost: 100,
    fuel_use: 150, bitmap: 4}, "Medium Hydrogen Thruster": {id: 740,
    weight: 8, strength: 40, cost: 400, fuel_use: 125, bitmap: [28, 2, 2]},
    "Large Hydrogen Thruster": {id: 741, weight: 24, strength: 120, cost: 800,
    fuel_use: 100, bitmap: [13, 3, 4]}, "Tiny Ion Thruster": {id: 742,
    weight: .75, strength: 2.5, cost: 100, energy_use: 275, bitmap: [9, .5,
    .5]}, "Small Ion Thruster": {id: 743, weight: 3, strength: 10, cost: 100,
    energy_use: 250, bitmap: 0}, "Medium Ion Thruster": {id: 744, weight: 6,
    strength: 20, cost: 400, energy_use: 225, bitmap: [1, 1, 2]},
    "Large Ion Thruster": {id: 745, weight: 18, strength: 60, cost: 800,
    energy_use: 200, bitmap: [2, 2, 3]}, "Reaction Wheel": {id: 746, weight: 2,
    strength: 10, cost: 100, energy_use: 100, bitmap: 34},
    "Small Hydrogen Tank": {id: 754, weight: 2, strength: 10, cost: 100,
    fuel_store: 30, bitmap: 89}, "Medium Hydrogen Tank": {id: 755, weight: 8,
    strength: 40, cost: 400, fuel_store: 150, bitmap: [86, 2, 2]},
    "Large Hydrogen Tank": {id: 756, weight: 18, strength: 90, cost: 900,
    fuel_store: 375, bitmap: [92, 3, 3]}, "Small Battery": {id: 757, weight: 3,
    strength: 10, cost: 100, energy_store: 20, bitmap: 41},
    "Medium Battery": {id: 758, weight: 12, strength: 40, cost: 400,
    energy_store: 100, bitmap: [44, 2, 2]}, "Large Battery": {id: 759,
    weight: 18, strength: 60, cost: 600, energy_store: 175, bitmap: [42, 2,
    3]}, "Small Storage Rack": {id: 760, weight: 3, strength: 10, cost: 100,
    cargo_store: 20, bitmap: 88}, "Medium Storage Rack": {id: 761,
    weight: 12, strength: 40, cost: 400, cargo_store: 100, bitmap: [80, 2, 2]},
    "Large Storage Rack": {id: 762, weight: 27, strength: 90, cost: 900,
    cargo_store: 250, bitmap: [68, 3, 3]}, "Small Hydraulic Drill": {id: 770,
    weight: 3, strength: 10, cost: 100, energy_use: 1, cargo_use: [-1, 1.02],
    bitmap: 24}, Cannon: {id: 771, weight: 2, strength: 10, cost: 100,
    bitmap: 36}, "Rotary Cannon": {id: 772, weight: 2, strength: 10,
    cost: 200, bitmap: 37}, "Plasma Cannon": {id: 773, weight: 2,
    strength: 10, cost: 200, energy_use: [10, 1.02], bitmap: 38},
    "Pulse Laser": {id: 774, weight: 2, strength: 10, cost: 200,
    energy_use: [2, .52], bitmap: 39}, "Beam Laser": {id: 775, weight: 2,
    strength: 10, cost: 200, energy_use: 4, bitmap: 40},
    __placeholder776__: {id: 776, bitmap: 167}, "Weight Block": {id: 786,
    weight: 10, strength: 10, cost: 100, bitmap: 172},
    "Armor Block": {id: 787, weight: 5, strength: 50, cost: 100,
    bitmap: 173}, "Solar Block": {id: 788, weight: 1, strength: 2, cost: 100,
    energy_use: -.25, bitmap: 136}, "Small Solar Panel": {id: 789, weight: 1,
    strength: .5, cost: 100, energy_use: -.75, bitmap: [133, 1, 2]},
    Hinge: {id: 790, weight: 5, strength: 10, cost: 100, bitmap: 12},
    Separator: {id: 791, weight: 1, strength: 1, cost: 100, bitmap: 132},
    Piston: {id: 792, weight: 5, strength: 10, cost: 100, bitmap: 31},
    "Camera Block": {id: 793, weight: 1, strength: 10, cost: 100,
    bitmap: 171}, "Ghost Block": {id: 794, weight: 1, strength: 10,
    cost: 100, bitmap: 174}, Dock: {id: 795, weight: 1, strength: 10,
    cost: 100, bitmap: [129, 1, .5]}, "Small Rift Drive": {id: 796, weight: 5,
    strength: 10, cost: 500, bitmap: 175}, __placeholder798__: {id: 798,
    bitmap: [131, 1, .5]}, __placeholder799__: {id: 799, bitmap: [130, 1, .5]},
    "Constant On Signal": {id: 802, weight: .25, strength: 2.5, cost: 100,
    bitmap: [95, .5, .5]}, "Control Block": {id: 803, weight: 1, strength: 10,
    cost: 100, bitmap: 99}, "AND Gate": {id: 804, weight: 1, strength: 10,
    cost: 100, bitmap: 103}, "NAND Gate": {id: 805, weight: 1, strength: 10,
    cost: 100, bitmap: 104}, "OR Gate": {id: 806, weight: 1, strength: 10,
    cost: 100, bitmap: 105}, "NOR Gate": {id: 807, weight: 1, strength: 10,
    cost: 100, bitmap: 106}, "XOR Gate": {id: 808, weight: 1, strength: 10,
    cost: 100, bitmap: 107}, "XNOR Gate": {id: 809, weight: 1, strength: 10,
    cost: 100, bitmap: 108}, "NOT Gate": {id: 810, weight: .5, strength: 5,
    cost: 100, bitmap: [109, 1, .5]}, LED: {id: 811, weight: .25,
    strength: 2.5, cost: 100, bitmap: [110, .5, .5]}, Delay: {id: 812,
    weight: .5, strength: 5, cost: 100, bitmap: [111, 1, .5]},
    "Constant Number": {id: 813, weight: .25, strength: 2.5, cost: 100,
    bitmap: [112, .5, .5]}, "Speed Sensor": {id: 814, weight: 1, strength: 10,
    cost: 100, bitmap: 113}, "Tilt Sensor": {id: 815, weight: 1,
    strength: 10, cost: 100, bitmap: 114}, "Distance Sensor": {id: 816,
    weight: 1, strength: 10, cost: 100, bitmap: 115}, "GPS Sensor": {id: 817,
    weight: 1, strength: 10, cost: 100, bitmap: 116}, "Numerical Inverter": {
    id: 818, weight: .5, strength: 5, cost: 100, bitmap: [117, 1, .5]}, Clamp:
    {id: 819, weight: .5, strength: 5, cost: 100, bitmap: [118, 1, .5]}, Abs: {
    id: 820, weight: .5, strength: 5, cost: 100, bitmap: [119, 1, .5]},
    "Threshold Gate": {id: 821, weight: .5, strength: 5, cost: 100,
    bitmap: [120, 1, .5]}, "Numerical Switchbox": {id: 822, weight: 1,
    strength: 10, cost: 100, bitmap: 121}, "Function Block": {id: 823,
    weight: 1, strength: 10, cost: 100, bitmap: 122}, "Memory Register": {
    id: 824, weight: 1, strength: 10, cost: 100, bitmap: 123}, Gauge: {
    id: 825, weight: .5, strength: 5, cost: 100, bitmap: [124, .5, 1]},
    Dial: {id: 826, weight: .25, strength: 2.5, cost: 100, bitmap: [125, .5,
    .5]}, "Digital Display": {id: 827, weight: .5, strength: 5, cost: 100,
    bitmap: [126, 1, .5]}, "Push To Toggle": {id: 828, weight: .5,
    strength: 5, cost: 100, bitmap: [127, 1, .5]}, __placeholder834__: {
    id: 834, bitmap: 176}, __placeholder835__: {id: 835, bitmap: 177},
    __placeholder836__: {id: 836, bitmap: 178}, __placeholder837__: {id: 837,
    bitmap: 179}, __placeholder838__: {id: 838, bitmap: 180},
    __placeholder839__: {id: 839, bitmap: 181}, __placeholder840__: {id: 840,
    bitmap: [134, 2, 2]}, __placeholder841__: {id: 841, bitmap: [164, 1, 2]},
    __placeholder842__: {id: 842, bitmap: [165, 1, 2]}, __placeholder843__: {
    id: 843, bitmap: [166, 1, 2]}, __placeholder844__: {id: 844,
    bitmap: 183}, __placeholder845__: {id: 845, bitmap: [184, 2, 2]},
    __placeholder846__: {id: 846, bitmap: [186, 2, 2]}, __placeholder847__: {
    id: 847, bitmap: 160}, __placeholder848__: {id: 848, bitmap: 161},
    __placeholder849__: {id: 849, bitmap: 162}, __placeholder850__: {id: 850,
    bitmap: [144, 4, 1]}, __placeholder851__: {id: 851, bitmap: [158, 2, 1]},
    __placeholder852__: {id: 852, bitmap: [148, 2, 3]}, __placeholder853__: {
    id: 853, bitmap: 163}, __placeholder854__: {id: 854, bitmap: [140, 4,
    1]}, __placeholder855__: {id: 855, bitmap: 182}, __placeholder856__: {
    id: 856, bitmap: 155}, __placeholder857__: {id: 857, bitmap: 154},
    __NULL__: {id: 1023, bitmap: [-1, -1, -1]},
    // Core:{id:1024,weight:2,strength:20,cost:50,manufacturer:"DIT"},
    "T1 Block": {id: 1025, weight: 1, strength: 20, cost: 50,
    manufacturer: "DIT"}, "T2 Block": {id: 1026, weight: 2, strength: 40,
    cost: 80, manufacturer: "DIT"}, "T1 Wedge": {id: 1027, weight: .5,
    strength: 20, cost: 50, manufacturer: "DIT"}, "T1 Wedge 1x2": {id: 1028,
    weight: 1, strength: 20, cost: 50, manufacturer: "DIT"}, "T2 Wedge": {
    id: 1029, weight: 1, strength: 20, cost: 80, manufacturer: "DIT"},
    "Structure Block": {id: 1030, weight: 1, strength: 5, cost: 50,
    manufacturer: "DIT"},
    // "Glass Block": {id: 1031, weight: .5, strength: 5, cost: 50,
    // manufacturer: "HammerheadIndustries"}, "Glass Wedge": {id: 1032,
    // weight:.25,strength:5,manufacturer:"HammerheadIndustries",cost:50},
    "Station Block": {id: 1033, weight: 4, strength: 80, cost: 150,
    manufacturer: "DIT"}, "Simple Thruster": {id: 1034, weight: 2, strength:
    10, cost: 50, manufacturer: "DIT"}, Afterburner: {id: 1035, weight: 2,
    strength: 10, cost: 70, bitmap: 16, manufacturer: "FyrizeAerospace"},
    "Ion Thruster": {id: 1036, weight: 3, strength: 15, cost: 90,
    manufacturer: "FocusWorks"}, "Dynamo Thruster": {id: 1037, weight: 3,
    strength: 15, cost: 90, bitmap: 30, manufacturer: "HammerheadIndustries"},
    "Momentum Wheel": {id: 1038, weight: 2, strength: 10, cost: 50,
    manufacturer: "DIT"}, "Small Fuel Tank": {id: 1039, weight: 2,
    strength: 10, cost: 60, manufacturer: "DIT"}, "Medium Fuel Tank": {
    id: 1040, weight: 8, strength: 40, cost: 180, manufacturer: "DIT"},
    // "Small Battery": {id: 1041, weight: 3, strength: 10, cost: 60,
    // manufacturer: "DIT"}, "Medium Battery": {id: 1042, weight: 12,
    // strength: 40, cost: 180, manufacturer: "DIT"},
    "T1 Rammer": {id: 1043, weight: 1, strength: 20, cost: 70, bitmap: 64,
    manufacturer: "DIT"}, "T1 Blaster": {id: 1044, weight: 1, strength: 10,
    cost: 110, manufacturer: "DIT"}, "T1 Pulse Laser": {id: 1045, weight: 1,
    strength: 10, cost: 110, manufacturer: "DIT"}, "T1 Gatling Gun": {id: 1046,
    weight: 1, strength: 10, cost: 110, manufacturer: "DIT"},
    "T1 Rocket Launcher": {id: 1047, weight: 1, strength: 10, cost: 110,
    manufacturer: "DIT"}, Explosive: {id: 1048, weight: 1, strength: 1,
    cost: 60, manufacturer: "FyrizeAerospace"},
    "T1 Drill": {id: 1049, weight: 2, strength: 10, cost: 100,
    manufacturer: "DIT"}, "T1 Mining Laser": {id: 1050, weight: 3,
    strength: 10, cost: 200, manufacturer: "JunoIndustries"}, "Small Crate": {
    id: 1051, weight: 2, strength: 10, cost: 70, manufacturer: "DIT"},
    "Medium Crate": {id: 1052, weight: 8, strength: 40, cost: 210,
    manufacturer: "DIT"}, Connector: {id: 1053, weight: .5, strength: 10,
    cost: 100, manufacturer: "DIT"}, "T1 Solar Panel": {id: 1054, weight: .5,
    strength: 1, cost: 70, manufacturer: "FocusWorks"}, "T2 Solar Panel": {
    id: 1055, weight: .5, strength: 1, cost: 100, manufacturer: "FocusWorks"},
    // "Solar Block": {id: 1056, weight: 1, strength: 10, cost: 70,
    // manufacturer: "FocusWorks"}, Hinge: {id: 1057, weight: 1, strength: 20,
    // cost: 80, manufacturer: "DIT"}, "Camera Block": {id: 1059, weight: 1,
    // strength: 20, cost: 100, manufacturer: "DIT"},
    Seperator: {id: 1058,  weight: 1, strength: 10, cost: 80,
    manufacturer: "DIT"}, "T1 Nano Healer": {id: 1060, weight: 1,
    strength: 10, cost: 130, bitmap: 66, manufacturer: "FocusWorks"}, 
    __placeholder969__: {id: 969, weight: .169, cost: 6969, bitmap: 82},
    ControlBlock: {id: 1 + 1280, bitmap: 1071, weight: 1,
    resources: [{type: "Power", usage: -.1}, {type: "Power", capacity: 10}]},
    Gyro1: {id: 9 + 1280, bitmap: 1072, weight: 1, resources: [{type: "Power",
    usage: -.2}]}, Camera: {id: 20 + 1280, bitmap: 1073, weight: .5}, Scope: {
    id: 115 + 1280, bitmap: 1075, weight: 1}, Beacon: {id: 114 + 1280,
    bitmap: 1074, weight: .8}, FuelTank0: {id: 2 + 1280, bitmap: 1079,
    weight: .2}, FuelTank1: {id: 42 + 1280, bitmap: [1098, 1, 2],
    old: "FuelTank_1", weight: .7}, FuelTank2: {id: 12 + 1280, bitmap: [1080,
    2, 2], weight: 1.2}, FuelTank4: {id: 146 + 1280, bitmap: [1082, 3, 3],
    weight: 2}, FuelTank3: {id: 147 + 1280, bitmap: [1085, 4, 4], weight: 4},
    DeutTank0: {id: 148 + 1280, bitmap: 1806, weight: .2}, DeutTank1: {
    id: 149 + 1280, bitmap: [1796, 1, 2], weight: .7}, DeutTank2: {
    id: 150 + 1280, bitmap: [1791, 2, 2], weight: 1.2}, DeutTank4: {
    id: 151 + 1280, bitmap: [1809, 3, 3], weight: 2}, DeutTank3: {
    id: 152 + 1280, bitmap: [1812, 4, 4], weight: 4}, ExotTank0: {
    id: 153 + 1280, bitmap: 1134, weight: .2}, ExotTank1: {id: 154 + 1280,
    bitmap: [1099, 1, 2], weight: .7}, ExotTank2: {id: 155 + 1280,
    bitmap: [1116, 2, 2], weight: 1.2}, ExotTank4: {id: 156 + 1280,
    bitmap: [1109, 3, 3], weight: 2}, ExotTank3: {id: 157 + 1280,
    bitmap: [1121, 4, 4], weight: 4}, GlowTank0: {id: 158 + 1280, bitmap: 1511,
    weight: .2}, GlowTank2: {id: 159 + 1280, bitmap: [1521, 2, 2],
    weight: 1.2}, GlowTank4: {id: 160 + 1280, bitmap: [1494, 3, 3], weight: 2},
    Battery0: {id: 16 + 1280, bitmap: 1209, weight: 1}, Battery1: {
    id: 22 + 1280, bitmap: [1200, 2, 1], weight: 2}, Battery2: {id: 17 + 1280,
    bitmap: [1182, 2, 2], weight: 4}, Battery4: {id: 161 + 1280, bitmap: [1217,
    3, 3], weight: 9}, Battery3: {id: 162 + 1280, bitmap: [1211, 4, 4],
    weight: 14}, Pipe: {id: 163 + 1280, bitmap: 1384, weight: .8},
    BackgroundPipe: {id: 164 + 1280, bitmap: 1974, weight: .8}, Engine_Fuel1: {
    id: 3 + 1280, bitmap: 1171, weight: 1, resources: [{type: "Fuel",
    usage: -1.5}, {type: "Power", usage: 6}]}, Engine_Fuel2: {id: 7 + 1280,
    bitmap: 1158, weight: 1.6, resources: [{type: "Fuel", usage: -3}, {
    type: "Power", usage: 9}]}, Engine_Fuel4: {id: 178 + 1280, bitmap: [1143,
    2, 2], weight: 6, resources: [{type: "Fuel", usage: -26}, {type: "Power",
    usage: 52}]}, Engine_Fuel3: {id: 24 + 1280, bitmap: [1161, 1, 2],
    weight: 2.4, resources: [{type: "Fuel", usage: -.4}, {type: "Power",
    usage: 4}]}, Engine_Hybrid1: {id: 8 + 1280, bitmap: 1366, weight: 1.4,
    resources: [{type: "Fuel", usage: -1.5}, {type: "Power", usage: -1.25}]},
    Engine_Exot1: {id: 179 + 1280, bitmap: [1963, 1, 2], weight: 2.5,
    resources: [{type: "Exot", usage: -3}, {type: "Power", usage: -5}]},
    Engine_Power1: {id: 4 + 1280, bitmap: 1159, weight: .3, resources: [{
    type: "Power", usage: -1.5}]}, Engine_Power2: {id: 6 + 1280, bitmap: 1160,
    weight: .5, resources: [{type: "Power", usage: -2.8}]}, Engine_Power3: {
    id: 5 + 1280, bitmap: 1157, weight: 1, resources: [{type: "Power",
    usage: -4}]}, Engine_Power4: {id: 25 + 1280, bitmap: [1136, 1, 3],
    weight: 3, resources: [{type: "Power", usage: -8}, {type: "Deut",
    usage: -.17}, {type: "Deut", capacity: 30}]}, Engine_Big1: {id: 180 + 1280,
    bitmap: [1137, 2, 5], weight: 15, resources: [{type: "Power", usage: -70},
    {type: "Deut", usage: -1.11}, {type: "Deut", capacity: 100}]},
    Engine_Big2: {id: 181 + 1280, bitmap: [1179, 3, 4], weight: 15,
    resources: [{type: "Power", usage: -80}, {type: "Fuel", usage: -4}]},
    Engine_Big3: {id: 182 + 1280, bitmap: [1305, 4, 6], weight: 30,
    resources: [{type: "Power", usage: -150}, {type: "Exot", usage: -6}]},
    Engine_Solid1: {id: 61 + 1280, bitmap: [1287, 1, 2], weight: 1.5,
    resources: [{type: "SolidFuel", usage: -2}, {type: "SolidFuel",
    capacity: 50}]}, SolarBlock: {id: 216 + 1280, bitmap: 1988, weight: .1,
    resources: [{type: "Power", usage: .6}]}, Reactor0: {id: 15 + 1280,
    bitmap: 1172, editor: "SolarPanel", weight: .2, resources: [{type: "Power",
    usage: 2}]}, SolarPanel1: {id: 210 + 1280, bitmap: [1162, 2, 1],
    editor: "SolarPanelMed", weight: .6, resources: [{type: "Power",
    usage: 9}]}, SolarPanel2: {id: 211 + 1280, bitmap: [1166, 4, 1],
    editor: "SolarPanelBig", weight: 2, resources: [{type: "Power",
    usage: 35}]}, Reactor1: {id: 11 + 1280, bitmap: 1986, weight: 1,
    resources: [{type: "Power", usage: 3}]}, Reactor2: {id: 212 + 1280,
    bitmap: [1488, 2, 1], weight: 2, resources: [{type: "Power", usage: 8}, {
    type: "Fuel", usage: -.66}, {type: "Fuel", capacity: 30}]}, Reactor3: {
    id: 14 + 1280, bitmap: [1357, 2, 1], weight: 3, resources: [{type: "Power",
    usage: 9}, {type: "Exot", usage: -.2}, {type: "Exot", capacity: 15}]},
    Reactor4: {id: 23 + 1280, bitmap: [1288, 2, 2], weight: 7, resources: [{
    type: "Power", usage: 15}]}, Reactor5: {id: 21 + 1280, bitmap: [1959, 3,
    3], weight: 12, resources: [{type: "Power", usage: 33}]}, Reactor8: {
    id: 213 + 1280, bitmap: [1354, 3, 4], weight: 9, resources: [{
    type: "Power", usage: 60}, {type: "Deut", usage: -.5}, {type: "Deut",
    capacity: 50}]}, Reactor6: {id: 214 + 1280, bitmap: [1175, 4, 4],
    weight: 20, resources: [{type: "Power", usage: 70}, {type: "Fuel",
    usage: -1.25}]}, Reactor7: {id: 215 + 1280, bitmap: [1309, 5, 5],
    weight: 28, resources: [{type: "Power", usage: 130}, {type: "Exot",
    usage: -1.33}]}, Armor_Basic: {id: 13 + 1280, bitmap: 1274, weight: 1},
    Armor_BasicBig: {id: 242 + 1280, bitmap: [1290, 2, 2], weight: 4},
    Armor_Laser1: {id: 26 + 1280, bitmap: 1210, weight: .8},
    Armor_LaserWedge0: {id: 243 + 1280, bitmap: 1215, weight: .4},
    Armor_LaserWedge1: {id: 244 + 1280, bitmap: [1224, 1, 2], weight: .8},
    Armor_LaserWedge2: {id: 245 + 1280, bitmap: [1216, 1, 3], weight: 1.2},
    Armor_LaserWedge3: {id: 246 + 1280, bitmap: [1243, 1, 4], weight: 1.6},
    Armor_LaserWedge4: {id: 247 + 1280, bitmap: [1242, 1, 5], weight: 2},
    Armor_Heavy: {id: 27 + 1280, bitmap: 1279, weight: 1.8},
    Armor_HeavyWedge0: {id: 248 + 1280, bitmap: 1280, weight: .9},
    Armor_HeavyWedge1: {id: 249 + 1280, bitmap: [1273, 1, 2], weight: 1.8},
    Armor_HeavyWedge2: {id: 250 + 1280, bitmap: [1246, 1, 3], weight: 2.7},
    Armor_HeavyWedge3: {id: 251 + 1280, bitmap: [1244, 1, 4], weight: 3.6},
    Armor_HeavyWedge4: {id: 252 + 1280, bitmap: [1245, 1, 5], weight: 4.5},
    Armor_Laser2: {id: 28 + 1280, bitmap: 1275, weight: .8, resources: [{
    type: "Power", usage: .5}]}, Armor_Laser2Wedge0: {id: 253 + 1280,
    bitmap: 1265, weight: .4, resources: [{type: "Power", usage: .25}]},
    Armor_Laser2Wedge1: {id: 254 + 1280, bitmap: [1247, 1, 2], weight: .8,
    resources: [{type: "Power", usage: .5}]}, Armor_Laser2Wedge2: {
    id: 255 + 1280, bitmap: [1248, 1, 3], weight: 1.2, resources: [{
    type: "Power", usage: .75}]}, Armor_Laser2Wedge3: {id: 256 + 1280,
    bitmap: [1249, 1, 4], weight: 1.6, resources: [{type: "Power", usage: 1}]},
    Armor_Laser2Wedge4: {id: 257 + 1280, bitmap: [1250, 1, 5], weight: 2,
    resources: [{type: "Power", usage: 1.25}]}, Armor_Regen: {id: 29 + 1280,
    bitmap: 1385, weight: 1, resources: [{type: "Power", usage: -.2}]},
    Shield1: {id: 31 + 1280, bitmap: 1304, weight: 1.2, resources: [{
    type: "Power", usage: -4}]}, Shield2: {id: 258 + 1280, bitmap: 1295,
    weight: 1, resources: [{type: "Power", usage: -2}]}, Shield3: {
    id: 259 + 1280, bitmap: [1283, 3, 3], weight: 15, resources: [{
    type: "Power", usage: -30}, {type: "Exot", usage: -.2}]}, Weapon_bomb1: {
    id: 19 + 1280, bitmap: 1394, weight: 1}, Weapon_bomb2: {id: 37 + 1280,
    bitmap: 1135, weight: 1}, Weapon_Laser1: {id: 35 + 1280, bitmap: 1367,
    weight: 1, resources: [{type: "Power", usage: -1}]}, Weapon_Laser2: {
    id: 56 + 1280, bitmap: [1359, 1, 2], weight: 1.5, resources: [{
    type: "Power", usage: -10}]}, Weapon_Laser3: {id: 60 + 1280, bitmap: [1360,
    1, 2], weight: 1.5, resources: [{type: "Power", usage: -10}]},
    Weapon_Machinegun1: {id: 55 + 1280, bitmap: 1375, weight: 1, resources: [{
    type: "Iron", usage: -.01}]}, Weapon_Machinegun2: {id: 274 + 1280,
    bitmap: [1361, 1, 2], weight: 1.5, resources: [{type: "Power", usage: -.2},
    {type: "Iron", usage: -.2}]}, Weapon_Cannon1: {id: 275 + 1280,
    bitmap: [1362, 1, 3], weight: 2, resources: [{type: "Power", usage: -1}, {
    type: "Iron", usage: -1}]}, Weapon_Cannon2: {id: 276 + 1280, bitmap: [1377,
    2, 6], weight: 6, resources: [{type: "Power", usage: -10}, {type: "Iron",
    usage: -6}, {type: "Fuel", usage: -10}]}, Weapon_PlasmaCannon1: {
    id: 277 + 1280, bitmap: [1393, 1, 2], weight: 1.5, resources: [{
    type: "Power", usage: -20}, {type: "Fuel", usage: -5}]},
    Weapon_PlasmaCannon2: {id: 278 + 1280, bitmap: [1379, 1, 4], weight: 3,
    resources: [{type: "Power", usage: -40}, {type: "Fuel", usage: -10}]},
    Weapon_NeutCannon1: {id: 279 + 1280, bitmap: [1415, 1, 4], weight: 3,
    resources: [{type: "Power", usage: -30}, {type: "Deut", usage: -1.5}, {
    type: "Deut", capacity: 22}]}, Weapon_DMG1: {id: 58 + 1280, bitmap: 1376,
    weight: 1, resources: [{type: "Power", usage: -10}]}, Weapon_Rocket1: {
    id: 64 + 1280, bitmap: [1469, 1, 3], weight: 3, resources: [{type: "Power",
    usage: -10}, {type: "Fuel", usage: -9}, {type: "Titanium", usage: -5}, {
    type: "Fuel", capacity: 27}]}, Weapon_Rocket2: {id: 280 + 1280,
    bitmap: [1431, 2, 7], weight: 15, resources: [{type: "Power", usage: -500},
    {type: "Fuel", usage: -180}, {type: "Deut", usage: -220}, {
    type: "Titanium", usage: -50}, {type: "Iron", usage: -40}, {type: "Fuel",
    capacity: 180}]}, Weapon_Railgun1: {id: 281 + 1280, bitmap: [1448, 1, 7],
    weight: 15, resources: [{type: "Power", usage: -1500}, {type: "Tungsten",
    usage: -25}]}, Utility_Decoupler: {id: 34 + 1280, bitmap: 1403,
    weight: .1}, Utility_PipeDecoupler: {id: 315 + 1280, bitmap: 1966,
    weight: .2}, Utility_Hinge: {id: 306 + 1280, bitmap: 1479, weight: 1},
    Utility_Piston: {id: 307 + 1280, bitmap: [1447, 1, 2], weight: 2,
    resources: [{type: "Power", usage: -1}]}, Utility_Rotor: {id: 308 + 1280,
    bitmap: 1480, weight: .3, resources: [{type: "Power", usage: -1}]},
    Utility_Pump: {id: 309 + 1280, bitmap: 1532, weight: 1},
    Utility_SolidPump: {id: 310 + 1280, bitmap: 1533, weight: 1},
    Utility_VOID: {id: 311 + 1280, bitmap: 1523, weight: 1},
    Utility_PipePiston: {id: 316 + 1280, bitmap: [1964, 1, 2], weight: 2,
    resources: [{type: "Power", usage: -1}]}, Utility_PipeRotor: {
    id: 317 + 1280, bitmap: 1965, weight: .3, resources: [{type: "Power",
    usage: -1}]}, Utility_Docking1: {id: 36 + 1280, bitmap: 1534, weight: .5},
    Utility_Docking2: {id: 54 + 1280, bitmap: 1582, weight: .6},
    Utility_GPMP: {id: 62 + 1280, bitmap: 1451, weight: 1, resources: [{
    type: "Power", usage: -2}]}, Utility_Decelerator: {id: 312 + 1280,
    bitmap: 1574, weight: 1, resources: [{type: "Power", usage: -.2}]},
    Utility_DirectionalDecelerator: {id: 318 + 1280, bitmap: 2012, weight: 1,
    resources: [{type: "Power", usage: -.2}]}, Utility_MobileSpawn: {
    id: 313 + 1280, bitmap: 1583, weight: 1}, Utility_Wheel1: {id: 65 + 1280,
    bitmap: 1460, resources: [{type: "Power", usage: -.1}]}, Utility_Wheel2: {
    id: 314 + 1280, bitmap: [1461, 2, 2], weight: 2, resources: [{
    type: "Power", usage: -.5}]}, Utility_Sign: {id: 319 + 1280, bitmap: 1990,
    weight: 1}, Utility_TogglableCollider: {id: 320 + 1280, bitmap: 1987,
    weight: 1}, Drill0: {id: 321 + 1280, bitmap: 1816, editor: "Anchor",
    weight: 1, resources: [{type: "Power", usage: 0}]}, Drill1: {
    id: 338 + 1280, bitmap: [1520, 1, 2], weight: 2, resources: [{
    type: "Power", usage: -5}]}, Drill2: {id: 339 + 1280, bitmap: [1497, 2, 4],
    weight: 8, resources: [{type: "Power", usage: -30}]}, Drill3: {
    id: 340 + 1280, bitmap: [1463, 3, 8], weight: 30, resources: [{
    type: "Power", usage: -100}]}, Grinder: {id: 358 + 1280, bitmap: 1817,
    weight: 1.5, resources: [{type: "Power", usage: -1}]}, Excavator1: {
    id: 341 + 1280, bitmap: [1584, 3, 2], weight: 6, resources: [{
    type: "Power", usage: -2}]}, Excavator2: {id: 342 + 1280, bitmap: [1732, 6,
    4], weight: 24, resources: [{type: "Power", usage: -7}]}, ExotCollector1: {
    id: 343 + 1280, bitmap: [1539, 5, 5], weight: 35, resources: [{
    type: "Power", usage: -30}, {type: "Exot", usage: 4}]}, Cargo0: {
    id: 344 + 1280, bitmap: 1573, weight: .5}, Cargo1: {id: 345 + 1280,
    bitmap: [1571, 2, 2], weight: 2}, Cargo2: {id: 346 + 1280, bitmap: [1535,
    4, 4], weight: 8}, Converter_Electrolyzer1: {id: 347 + 1280, bitmap: [1714,
    1, 2], weight: 4, recepies: [[{type: "ElectrolyzerWater", usage: -1}, {
    type: "Fuel", usage: 1}, {type: "Power", usage: -12}], [{type: "Ice",
    usage: -2}, {type: "ElectrolyzerWater", usage: 2}]], resources: [{
    type: "ElectrolyzerWater", capacity: 10}]}, Converter_Electrolyzer2: {
    id: 348 + 1280, bitmap: [1712, 2, 4], weight: 16, recepies: [[{
    type: "ElectrolyzerWater", usage: -6}, {type: "Fuel", usage: 6}, {
    type: "Power", usage: -72}], [{type: "Ice", usage: -12}, {
    type: "ElectrolyzerWater", usage: 12}]], resources: [{
    type: "ElectrolyzerWater", capacity: 60}]}, Converter_Electrolyzer3: {
    id: 349 + 1280, bitmap: [1661, 4, 8], weight: 64, recepies: [[{
    type: "ElectrolyzerWater", usage: -32}, {type: "Fuel", usage: 32}, {
    type: "Power", usage: -384}], [{type: "Ice", usage: -64}, {
    type: "ElectrolyzerWater", usage: 64}]], resources: [{
    type: "ElectrolyzerWater", capacity: 640}]}, Converter_Deut1: {
    id: 350 + 1280, bitmap: [1696, 1, 2], weight: 4, recepies: [[{
    type: "GlowWaterMixture", usage: -1}, {type: "Deut", usage: .5}, {
    type: "Power", usage: -2.5}], [{type: "Ice", usage: -.5}, {type: "Glow",
    usage: -.5}, {type: "GlowWaterMixture", usage: 2}]], resources: [{
    type: "GlowWaterMixture", capacity: 5}]}, Converter_Deut2: {id: 351 + 1280,
    bitmap: [1710, 2, 4], weight: 16, recepies: [[{type: "GlowWaterMixture",
    usage: -7}, {type: "Deut", usage: 3.5}, {type: "Power", usage: -17.5}], [{
    type: "Ice", usage: -3.5}, {type: "Glow", usage: -3.5}, {
    type: "GlowWaterMixture", usage: 14}]], resources: [{
    type: "GlowWaterMixture", capacity: 35}]}, Converter_Deut3: {
    id: 352 + 1280, bitmap: [1638, 4, 8], weight: 64, recepies: [[{
    type: "GlowWaterMixture", usage: -42}, {type: "Deut", usage: 21}, {
    type: "Power", usage: -105}], [{type: "Ice", usage: -21}, {type: "Glow",
    usage: -21}, {type: "GlowWaterMixture", usage: 84}]], resources: [{
    type: "GlowWaterMixture", capacity: 210}]}, Converter_Exot1: {
    id: 353 + 1280, bitmap: [1411, 2, 4], weight: 16, recepies: [[{
    type: "MoltenBrel", usage: -2}, {type: "Exot", usage: 4}, {type: "Power",
    usage: -40}], [{type: "ExoticMinerals", usage: -.8}, {type: "MoltenBrel",
    usage: 4}]], resources: [{type: "MoltenBrel", capacity: 70}]},
    Converter_Exot2: {id: 354 + 1280, bitmap: [1389, 4, 8], weight: 64,
    recepies: [[{type: "MoltenBrel", usage: -12}, {type: "Exot", usage: 24}, {
    type: "Power", usage: -240}], [{type: "ExoticMinerals", usage: -4.8}, {
    type: "MoltenBrel", usage: 24}]], resources: [{type: "MoltenBrel",
    capacity: 420}]}, Converter_Smelter1: {id: 355 + 1280, bitmap: [1587, 2,
    2], weight: 8, recepies: [[{type: "IronOre", usage: -2}, {type: "Iron",
    usage: .4}, {type: "Power", usage: -7.5}], [{type: "TitaniumOre",
    usage: -2}, {type: "Titanium", usage: .5}, {type: "Power", usage: -7.5}],
    [{type: "Rock", usage: -2}, {type: "Silicon", usage: .5}, {type: "Power",
    usage: -7.5}], [{type: "TungstenOre", usage: -2}, {type: "Tungsten",
    usage: .1}, {type: "Power", usage: -12.5}], [{type: "GoldOre", usage: -2},
    {type: "Gold", usage: .1}, {type: "Power", usage: -12.5}]], resources: []},
    Converter_Smelter2: {id: 356 + 1280, bitmap: [1602, 4, 4], weight: 32,
    recepies: [[{type: "IronOre", usage: -10}, {type: "Iron", usage: 3}, {
    type: "Power", usage: -37.5}], [{type: "TitaniumOre", usage: -10}, {
    type: "Titanium", usage: 3.75}, {type: "Power", usage: -37.5}], [{
    type: "Rock", usage: -10}, {type: "Silicon", usage: 3.75}, {type: "Power",
    usage: -37.5}], [{type: "TungstenOre", usage: -10}, {type: "Tungsten",
    usage: 1}, {type: "Power", usage: -50}], [{type: "GoldOre", usage: -10}, {
    type: "Gold", usage: 1}, {type: "Power", usage: -50}], [{
    type: "PlatinumOre", usage: -10}, {type: "Platinum", usage: .25}, {
    type: "Power", usage: -100}], [{type: "UraniumOre", usage: -10}, {
    type: "Uranium", usage: .25}, {type: "Power", usage: -100}]],
    resources: []}, Converter_Smelter3: {id: 357 + 1280, bitmap: [1589, 4, 8],
    weight: 64, recepies: [[{type: "IronOre", usage: -40}, {type: "Iron",
    usage: 15}, {type: "Power", usage: -110}, {type: "Deut", usage: -.1}], [{
    type: "TitaniumOre", usage: -40}, {type: "Titanium", usage: 20}, {
    type: "Power", usage: -110}, {type: "Deut", usage: -.1}], [{type: "Rock",
    usage: -40}, {type: "Silicon", usage: 20}, {type: "Power", usage: -110}, {
    type: "Deut", usage: -.1}], [{type: "TungstenOre", usage: -40}, {
    type: "Tungsten", usage: 5}, {type: "Power", usage: -150}, {type: "Deut",
    usage: -.2}], [{type: "GoldOre", usage: -40}, {type: "Gold", usage: 5}, {
    type: "Power", usage: -150}, {type: "Deut", usage: -.2}], [{
    type: "PlatinumOre", usage: -40}, {type: "Platinum", usage: 1.5}, {
    type: "Power", usage: -300}, {type: "Deut", usage: -.4}], [{
    type: "UraniumOre", usage: -40}, {type: "Uranium", usage: 1.5}, {
    type: "Power", usage: -300}, {type: "Deut", usage: -.4}]], resources: [{
    type: "Deut", capacity: 65}]}, Logic_LaserSensor: {id: 370 + 1280,
    bitmap: 1606, weight: 1}, Logic_LaserEmitter: {id: 382 + 1280,
    bitmap: 2013, weight: 1}, Logic_LaserReciever: {id: 383 + 1280,
    bitmap: 1980, weight: 1}, Logic_VelocitySensor: {id: 371 + 1280,
    bitmap: 1615, weight: 1}, Logic_AngVelocitySensor: {id: 372 + 1280,
    bitmap: 1624, weight: 1}, Logic_ResourceSensor: {id: 373 + 1280,
    bitmap: 1633, weight: 1}, Logic_HPSensor: {id: 384 + 1280, bitmap: 2014,
    weight: 1}, Logic_AngleSensor: {id: 385 + 1280, bitmap: 1995, weight: 1},
    Logic_CoordSensor: {id: 386 + 1280, bitmap: 1989, weight: 1},
    Logic_AltitudeSensor: {id: 387 + 1280, bitmap: 1996, weight: 1},
    Logic_Button: {id: 374 + 1280, bitmap: 1642, weight: 1}, Logic_Antenna: {
    id: 388 + 1280, bitmap: [1962, 1, 2], weight: 1.5}, Logic_Screen: {
    id: 375 + 1280, bitmap: 1651, weight: 1}, Logic_Timer: {id: 376 + 1280,
    bitmap: 1660, weight: 1}, Logic_Switch: {id: 377 + 1280, bitmap: 1669,
    weight: 1}, Logic_Randomizer: {id: 378 + 1280, bitmap: 1678, weight: 1},
    Logic_AndGate: {id: 379 + 1280, bitmap: 1076, weight: 1}, Logic_OrGate: {
    id: 380 + 1280, bitmap: 1077, weight: 1}, Logic_XorGate: {id: 381 + 1280,
    bitmap: 1078, weight: 1}, Decorative_Nose0: {id: 43 + 1280, bitmap: 1803,
    weight: .9}, Decorative_Nose1: {id: 46 + 1280, bitmap: [1807, 2, 1],
    weight: 1.6}, Decorative_Nose2: {id: 45 + 1280, bitmap: [1748, 2, 2],
    weight: 3.6}, Decorative_BackgroundBlock1: {id: 402 + 1280, bitmap: 1687},
    Decorative_Block1: {id: 49 + 1280, bitmap: 1804, weight: .1},
    Decorative_Block2: {id: 50 + 1280, bitmap: [1771, 1, 2], weight: .1},
    Decorative_Wedge0: {id: 44 + 1280, bitmap: 1802, old: "Decorative_Slope0",
    weight: .5}, Decorative_Wedge3: {id: 403 + 1280, bitmap: 1767,
    old: "Decorative_Slope3", weight: .1}, Decorative_Wedge1: {id: 47 + 1280,
    bitmap: [1768, 1, 2], old: "Decorative_Slope1", weight: 1},
    Decorative_Wedge2: {id: 48 + 1280, bitmap: [1786, 1, 2],
    old: "Decorative_Slope2", weight: .1}, Decorative_Wedge4: {id: 404 + 1280,
    bitmap: [1769, 1, 3], weight: 1.5}, Decorative_Wedge7: {id: 405 + 1280,
    bitmap: [1776, 1, 3], weight: .1}, Decorative_Wedge5: {id: 406 + 1280,
    bitmap: [1770, 1, 4], weight: 2}, Decorative_Wedge8: {id: 407 + 1280,
    bitmap: [1766, 1, 4], weight: .1}, Decorative_Wedge6: {id: 408 + 1280,
    bitmap: [1746, 1, 5], weight: 2.5}, Decorative_Wedge9: {id: 409 + 1280,
    bitmap: [1747, 1, 5], weight: .1}, Decorative_ConvexCurvedArmor1: {
    id: 410 + 1280, bitmap: 1914, weight: .5},
    Decorative_HollowConvexCurvedArmor1: {id: 411 + 1280, bitmap: 1851,
    weight: .1}, Decorative_ConvexCurvedArmor2: {id: 412 + 1280, bitmap: [1915,
    1, 2], weight: 1}, Decorative_HollowConvexCurvedArmor2: {id: 413 + 1280,
    bitmap: [1837, 1, 2], weight: .1}, Decorative_ConvexCurvedArmor3: {
    id: 414 + 1280, bitmap: [1921, 1, 3], weight: 1.5},
    Decorative_HollowConvexCurvedArmor3: {id: 415 + 1280, bitmap: [1850, 1, 3],
    weight: .1}, Decorative_ConvexCurvedArmor4: {id: 416 + 1280, bitmap: [1923,
    1, 4], weight: 2}, Decorative_HollowConvexCurvedArmor4: {id: 417 + 1280,
    bitmap: [1849, 1, 4], weight: .1}, Decorative_ConvexCurvedArmor5: {
    id: 418 + 1280, bitmap: [1916, 1, 5], weight: 2.5},
    Decorative_HollowConvexCurvedArmor5: {id: 419 + 1280, bitmap: [1836, 1, 5],
    weight: .1}, Decorative_ConcaveCurvedArmor1: {id: 420 + 1280, bitmap: 1955,
    weight: .5}, Decorative_HollowConcaveCurvedArmor1: {id: 421 + 1280,
    bitmap: 1880, weight: .1}, Decorative_ConcaveCurvedArmor2: {id: 422 + 1280,
    bitmap: [1948, 1, 2], weight: 1}, Decorative_HollowConcaveCurvedArmor2: {
    id: 423 + 1280, bitmap: [1870, 1, 2], weight: .1},
    Decorative_ConcaveCurvedArmor3: {id: 424 + 1280, bitmap: [1940, 1, 3],
    weight: 1.5}, Decorative_HollowConcaveCurvedArmor3: {id: 425 + 1280,
    bitmap: [1860, 1, 3], weight: .1}, Decorative_ConcaveCurvedArmor4: {
    id: 426 + 1280, bitmap: [1919, 1, 4], weight: 2},
    Decorative_HollowConcaveCurvedArmor4: {id: 427 + 1280, bitmap: [1826, 1,
    4], weight: .1}, Decorative_ConcaveCurvedArmor5: {id: 428 + 1280,
    bitmap: [1920, 1, 5], weight: 2.5}, Decorative_HollowConcaveCurvedArmor5: {
    id: 429 + 1280, bitmap: [1825, 1, 5], weight: .1},
    Decorative_HalfSpikeArmor: {id: 430 + 1280, bitmap: 1911, weight: .5},
    Decorative_HollowHalfSpikeArmor: {id: 431 + 1280, bitmap: 1881,
    weight: .1}, Decorative_SpikeArmor1: {id: 432 + 1280, bitmap: 1913,
    weight: .5}, Decorative_HollowSpikeArmor1: {id: 433 + 1280, bitmap: 1877,
    weight: .1}, Decorative_SpikeArmor2: {id: 434 + 1280, bitmap: [1922, 1, 2],
    weight: 1}, Decorative_HollowSpikeArmor2: {id: 435 + 1280, bitmap: [1862,
    1, 2], weight: .1}, Decorative_SpikeArmor3: {id: 436 + 1280, bitmap: [1933,
    1, 3], weight: 1.5}, Decorative_HollowSpikeArmor3: {id: 437 + 1280,
    bitmap: [1855, 1, 3], weight: .1}, Decorative_SpikeArmor4: {id: 438 + 1280,
    bitmap: [1917, 1, 4], weight: 2}, Decorative_HollowSpikeArmor4: {
    id: 439 + 1280, bitmap: [1848, 1, 4], weight: .1},
    Decorative_SpikeArmor5: {id: 440 + 1280, bitmap: [1918, 1, 5],
    weight: 2.5}, Decorative_HollowSpikeArmor5: {id: 441 + 1280, bitmap: [1838,
    1, 5], weight: .1}, Decorative_RoundSpikeArmor5: {id: 442 + 1280,
    bitmap: 1912, weight: .5}, Decorative_HollowRoundSpikeArmor5: {
    id: 443 + 1280, bitmap: 1882, weight: .1}, Decorative_TitaniumBeamArmor1: {
    id: 444 + 1280, bitmap: 1899, weight: .5},
    Decorative_HollowTitaniumBeamArmor1: {id: 445 + 1280, bitmap: 1888,
    weight: .1}, Decorative_TitaniumBeamArmor2: {id: 446 + 1280, bitmap: 1898,
    weight: .5}, Decorative_HollowTitaniumBeamArmor2: {id: 447 + 1280,
    bitmap: 1889, weight: .1}, Decorative_TitaniumBeamArmor3: {id: 448 + 1280,
    bitmap: 1894, weight: .5}, Decorative_HollowTitaniumBeamArmor3: {
    id: 449 + 1280, bitmap: 1890, weight: .1}, Decorative_TitaniumBeamArmor4: {
    id: 450 + 1280, bitmap: 1895, weight: .5},
    Decorative_HollowTitaniumBeamArmor4: {id: 451 + 1280, bitmap: 1891,
    weight: .1}, Decorative_TitaniumBeamArmor5: {id: 452 + 1280, bitmap: 1896,
    weight: .5}, Decorative_HollowTitaniumBeamArmor5: {id: 453 + 1280,
    bitmap: 1892, weight: .1}, Decorative_TitaniumDiamondShapedArmor: {
    id: 454 + 1280, bitmap: 1897, weight: .5},
    Decorative_HollowTitaniumDiamondShapedArmor: {id: 455 + 1280, bitmap: 1893,
    weight: .1}, Decorative_WireConnector1: {id: 456 + 1280, bitmap: 1883,
    weight: .5}, Decorative_WireConnector2: {id: 457 + 1280, bitmap: 1884,
    weight: .5}, Decorative_WireConnector3: {id: 458 + 1280, bitmap: 1885,
    weight: .5}, Decorative_WireConnector4: {id: 459 + 1280, bitmap: 1886,
    weight: .5}, Decorative_ThinDiagonalBeam1: {id: 460 + 1280, bitmap: 1953,
    weight: .5}, Decorative_SmallTriangle1: {id: 461 + 1280, bitmap: 1900,
    weight: .5}, Decorative_SmallSquare1: {id: 462 + 1280, bitmap: 1901,
    weight: .5}, Decorative_DiagonalBeam1: {id: 463 + 1280, bitmap: 1902,
    weight: .5}, Decorative_DiagonalBeam2: {id: 464 + 1280, bitmap: 1903,
    weight: .5}, Decorative_HalfSquare1: {id: 465 + 1280, bitmap: 1904,
    weight: .5}, Decorative_HalfSharpSquare1: {id: 466 + 1280, bitmap: 1905,
    weight: .5}, Decorative_LongSmallTriangle1: {id: 467 + 1280, bitmap: 1906,
    weight: .5}, Decorative_LBeam1: {id: 468 + 1280, bitmap: 1907, weight: .5},
    Decorative_DiagonalLBeam1: {id: 469 + 1280, bitmap: 1908, weight: .5},
    Decorative_InDentedTriangle1: {id: 470 + 1280, bitmap: 1909, weight: .5},
    Decorative_OutDentedTriangle1: {id: 471 + 1280, bitmap: 1910, weight: .5},
    Decorative_Antenna0: {id: 51 + 1280, bitmap: [1772, 1, 2], weight: .5},
    Decorative_Antenna1: {id: 59 + 1280, bitmap: [1789, 2, 2], weight: .5},
    Cheat_Source: {id: 472 + 1280, bitmap: 1997, weight: 1}, Cheat_Laser: {
    id: 473 + 1280, bitmap: 1998, weight: 1, resources: [{type: "Power",
    usage: 0}]}, Cheat_Engine: {id: 474 + 1280, bitmap: 1999, weight: 1,
    resources: [{type: "Power", usage: 0}]}, Cheat_Gyro: {id: 475 + 1280,
    bitmap: 2e3, weight: 1, resources: [{type: "Power", usage: 0}]},
    Cheat_GPMP: {id: 476 + 1280, bitmap: 2005, weight: 1, resources: [{
    type: "Power", usage: 0}]}, Cheat_Decelerator: {id: 477 + 1280,
    bitmap: 2006, weight: 1, resources: [{type: "Power", usage: 0}]},
    Cheat_ImmobilityBlock: {id: 478 + 1280, bitmap: 2007, weight: 1},
    Cheat_IndestructibilityBlock: {id: 479 + 1280, bitmap: 2008, weight: 1},
    Cheat_Ballast: {id: 480 + 1280, bitmap: 2009, weight: 1}, Cheat_Shield: {
    id: 481 + 1280, bitmap: 2010, weight: 1, resources: [{type: "Power",
    usage: 0}]}, Cheat_Bomb: {id: 482 + 1280, bitmap: 2011, weight: 1},
    Cheat_Structure: {id: 483 + 1280, bitmap: 1887, weight: 1}, Armor_Cheat1: {
    id: 484 + 1280, bitmap: 2004, weight: 1}, Armor_CheatWedge0: {
    id: 485 + 1280, bitmap: 1981, weight: .5}, Armor_CheatWedge1: {
    id: 486 + 1280, bitmap: [1982, 1, 2], weight: 1}, Armor_CheatWedge2: {
    id: 487 + 1280, bitmap: [1983, 1, 3], weight: 1.5}, Armor_CheatWedge3: {
    id: 488 + 1280, bitmap: [1975, 1, 4], weight: 2}, Armor_CheatWedge4: {
    id: 489 + 1280, bitmap: [1967, 1, 5], weight: 2.5}, ControlBlock_Probe: {
    id: 10 + 1280, bitmap: 1074, weight: .8, resources: [{type: "Power",
    usage: -.1}, {type: "Power", capacity: 5}]}, RCS: {id: 18 + 1280,
    bitmap: ["120 1969"]}, Decorative_Slope1: {id: 47 + 1280,
    new: "Decorative_Wedg    e1"}, Decorative_Slope2: {id: 48 + 1280,
    new: "Decorative_Wedge2"}, FuelTank_1: {id: 42 + 1280, new: "FuelTank1"},
    Decorative_Slope0: {id: 44 + 1280, new: "Decorative_Wedge2"},
    Decorative_Slope3: {id: 403 + 1280, new: "Decorative_Wedge3"},
    Utility_Whell1: {id: 65 + 1280, new: "Utility_Wheel1"}
  });
  Data.titles =
    /** @type {const} */
    ({
    0: "block",
    1: "wedge",
    2: "wedge_1x2",
    3: "pyramid",
    4: "pyramid_1x2",
    5: "inverse_pyramid",
    6: "inverse_pyramid_1x2",
    7: "hydrogen_tank_small",
    8: "rcs_rocket_thruster_small",
    9: "rocket_thruster_small",
    10: "cockpit_fighter",
    11: "cockpit_cruiser",
    32: "Cube",
    33: "Wedge",
    34: "Pyramid",
    35: "Inverse Pyramid",
    36: "Pilot Seat",
    37: "Thruster",
    38: "Reaction Wheel",
    39: "Window",
    40: "Wedge Window",
    41: "Pyramid Window",
    42: "Door",
    43: "Plate",
    44: "Wedge Plate",
    45: "Light",
    46: "Air Vent",
    47: "Airlock Controller",
    48: "Oxygen Refill Station",
    49: "Small Hydrolox Thruster",
    50: "Medium Hydrolox Thruster",
    51: "Large Hydrolox Thruster",
    52: "Hydrolox Tank",
    511: "__unknown__",
    690: "Core",
    691: "Block",
    692: "Wedge",
    693: "Wedge 1x2",
    694: "Wedge 1x4",
    695: "Pyramid",
    696: "Slab",
    697: "Smooth Corner",
    698: "Smooth Corner 1x2",
    699: "Smooth Corner 1x4",
    700: "Struct",
    701: "Glass Block",
    702: "Glass Wedge",
    703: "Slab Wedge",
    738: "Tiny Hydrogen Thruster",
    739: "Small Hydrogen Thruster",
    740: "Medium Hydrogen Thruster",
    741: "Large Hydrogen Thruster",
    742: "Tiny Ion Thruster",
    743: "Small Ion Thruster",
    744: "Medium Ion Thruster",
    745: "Large Ion Thruster",
    746: "Reaction Wheel",
    754: "Small Hydrogen Tank",
    755: "Medium Hydrogen Tank",
    756: "Large Hydrogen Tank",
    757: "Small Battery",
    758: "Medium Battery",
    759: "Large Battery",
    760: "Small Storage Rack",
    761: "Medium Storage Rack",
    762: "Large Storage Rack",
    770: "Small Hydraulic Drill",
    771: "Cannon",
    772: "Rotary Cannon",
    773: "Plasma Cannon",
    774: "Pulse Laser",
    775: "Beam Laser",
    776: "TNT",
    786: "Weight Block",
    787: "Armor Block",
    788: "Solar Block",
    789: "Small Solar Panel",
    790: "Hinge",
    791: "Separator",
    792: "Piston",
    793: "Camera Block",
    794: "Ghost Block",
    795: "Dock",
    796: "Small Rift Drive",
    798: "Red Magnet",
    799: "Inversed Dock",
    802: "Constant On Signal",
    803: "Control Block",
    804: "AND Gate",
    805: "NAND Gate",
    806: "OR Gate",
    807: "NOR Gate",
    808: "XOR Gate",
    809: "XNOR Gate",
    810: "NOT Gate",
    811: "LED",
    812: "Delay",
    813: "Constant Number",
    814: "Speed Sensor",
    815: "Tilt Sensor",
    816: "Distance Sensor",
    817: "GPS Sensor",
    818: "Numerical Inverter",
    819: "Clamp",
    820: "Abs",
    821: "Threshold Gate",
    822: "Numerical Switchbox",
    823: "Function Block",
    824: "Memory Register",
    825: "Gauge",
    826: "Dial",
    827: "Digital Display",
    828: "Push To Toggle",
    834: "station wall 4 sides LBRU",
    835: "station wall 2 sides corner LB",
    836: "station wall 1 side B",
    837: "station wall 0 sides",
    838: "station wall 3 sides LBR",
    839: "station wall 2 sides opposite LR",
    840: "station solar block",
    841: "station launchpad door casing",
    842: "station launchpad door middle",
    843: "station launchpad door ending",
    844: "station floor 1 1x1",
    845: "station floor 1 2x2",
    846: "station floor 2 2x2",
    847: "station door casing",
    848: "station door middle",
    849: "station door ending",
    850: "station launch terminal",
    851: "station bench",
    852: "station wardrobe",
    853: "station telescope",
    854: "station market terminal",
    855: "station wedge",
    856: "station foor 2 1x1",
    857: "station floor 3 1x1",
    969: "Clamp Chan",
    1023: "__NULL__",
    1024: "Core",
    1025: "T1 Block",
    1026: "T2 Block",
    1027: "T1 Wedge",
    1028: "T1 Wedge 1x2",
    1029: "T2 Wedge",
    1030: "Structure Block",
    1031: "Glass Block",
    1032: "Glass Wedge",
    1033: "Station Block",
    1034: "Simple Thruster",
    1035: "Afterburner",
    1036: "Ion Thruster",
    1037: "Dynamo Thruster",
    1038: "Momentum Wheel",
    1039: "Small Fuel Tank",
    1040: "Medium Fuel Tank",
    1041: "Small Battery",
    1042: "Medium Battery",
    1043: "T1 Rammer",
    1044: "T1 Blaster",
    1045: "T1 Pulse Laser",
    1046: "T1 Gatling Gun",
    1047: "T1 Rocket Launcher",
    1048: "Explosive",
    1049: "T1 Drill",
    1050: "T1 Mining Laser",
    1051: "Small Crate",
    1052: "Medium Crate",
    1053: "Connector",
    1054: "T1 Solar Panel",
    1055: "T2 Solar Panel",
    1056: "Solar Block",
    1057: "Hinge",
    1058: "Seperator",
    1059: "Camera Block",
    1060: "T1 Nano Healer",
    1281: "Cockpit",
    1282: "Tiny hydrogen tank",
    1283: "Chemical fuel engine",
    1284: "Photon engine",
    1285: "Neutron engine",
    1286: "Ion engine",
    1287: "Chemical fuel engine MK2",
    1288: "Plasma engine",
    1289: "Gyroscope",
    1290: "Probe core",
    1291: "Photon reactor",
    1292: "Medium hydrogen tank",
    1293: "Titanium armor",
    1294: "Exotic matter reactor",
    1295: "Small solar panel",
    1296: "Tiny battery",
    1297: "Medium battery",
    1298: "RCS",
    1299: "Bomb",
    1300: "Camera",
    1301: "Isotope-Z reactor",
    1302: "Small battery",
    1303: "Nuclear reactor",
    1304: "Nuclear engine",
    1305: "Deuterium engine",
    1306: "Insulator armor",
    1307: "Quartz armor",
    1308: "Bizarium armor",
    1309: "Regenerating armor",
    1311: "Basic force shield",
    1314: "Decoupler",
    1315: "Basic laser",
    1316: "Docking unit",
    1317: "Deuterium bomb",
    1322: "Small hydrogen tank",
    1323: "Small nose",
    1324: "1*1 wedge",
    1325: "Large nose",
    1326: "Medium nose",
    1327: "1*2 wedge",
    1328: "1*2 wedge",
    1329: "Structural block",
    1330: "Medium structural block",
    1331: "Small decorative antenna",
    1334: "Fuel docking unit",
    1335: "Machinegun",
    1336: "Heavy laser",
    1338: "Repulsion cannon",
    1339: "Medium decorative antenna",
    1340: "Heavy laser",
    1341: "Solid fuel booster",
    1342: "Gravity generator",
    1344: "Missile launcher",
    1345: "Small wheel",
    1394: "Beacon",
    1395: "Scope",
    1426: "Large hydrogen tank",
    1427: "Huge hydrogen tank",
    1428: "Tiny deuterium tank",
    1429: "Small deuterium tank",
    1430: "Medium deuterium tank",
    1431: "Large deuterium tank",
    1432: "Huge deuterium tank",
    1433: "Tiny exotic matter tank",
    1434: "Small exotic matter tank",
    1435: "Medium exotic matter tank",
    1436: "Large exotic matter tank",
    1437: "Huge exotic matter tank",
    1438: "Small GLOW tank",
    1439: "Medium GLOW tank",
    1440: "Large GLOW tank",
    1441: "Large battery",
    1442: "Huge battery",
    1443: "Pipe",
    1444: "Background pipe",
    1458: "Chemical fuel engine MK3",
    1459: "Exotic matter engine",
    1460: "Deuterium engine MK2",
    1461: "Fusion engine",
    1462: "Unstable matter engine",
    1490: "Medium solar panel",
    1491: "Large solar panel",
    1492: "Hydrogen generator",
    1493: "Deuterium reactor",
    1494: "Fusion reactor",
    1495: "Unstable matter reactor",
    1496: "Solar block",
    1522: "Heavy titanium armor",
    1523: "1*1 insulator wedge",
    1524: "1*2 insulator wedge",
    1525: "1*3 insulator wedge",
    1526: "1*4 insulator wedge",
    1527: "1*5 insulator wedge",
    1528: "1*1 quartz wedge",
    1529: "1*2 quartz wedge",
    1530: "1*3 quartz wedge",
    1531: "1*4 quartz wedge",
    1532: "1*5 quartz wedge",
    1533: "1*1 bizarium wedge",
    1534: "1*2 bizarium wedge",
    1535: "1*3 bizarium wedge",
    1536: "1*4 bizarium wedge",
    1537: "1*5 bizarium wedge",
    1538: "Strong force shield",
    1539: "Large force shield",
    1554: "Autocannon",
    1555: "Cannon",
    1556: "Heavy cannon",
    1557: "Plasma gun",
    1558: "Heavy plasma gun",
    1559: "Neutron blaster",
    1560: "Nuclear missile launcher",
    1561: "Railgun",
    1586: "Hinge",
    1587: "Piston",
    1588: "Rotor",
    1589: "Resource pump",
    1590: "Solid resource transporter",
    1591: "Resource vacuum",
    1592: "Decelerator",
    1593: "Mobile spawnpoint",
    1594: "Big wheel",
    1595: "Pipe decoupler",
    1596: "Pipe piston",
    1597: "Pipe rotor",
    1598: "Directional decelerator",
    1599: "Sign",
    1600: "Togglable collider",
    1601: "Anchor",
    1618: "Small drill",
    1619: "Medium drill",
    1620: "Large drill",
    1621: "Small excavator",
    1622: "Medium excavator",
    1623: "Exotic matter collector",
    1624: "Small container",
    1625: "Medium container",
    1626: "Large container",
    1627: "Small electrolyzer",
    1628: "Medium electrolyzer",
    1629: "Large electrolyzer",
    1630: "Small deuterium mixer",
    1631: "Medium deuterium mixer",
    1632: "Large deuterium mixer",
    1633: "Small exotic matter smelter",
    1634: "Large exotic matter smelter",
    1635: "Small smelter",
    1636: "Medium smelter",
    1637: "Large smelter",
    1638: "Grinder",
    1650: "Laser sensor",
    1651: "Velocity sensor",
    1652: "Angular velocity sensor",
    1653: "Resource sensor",
    1654: "1*3 wedge",
    1655: "Screen",
    1656: "Timer",
    1657: "Switch",
    1658: "Randomizer",
    1659: "AND-gate",
    1660: "OR-gate",
    1661: "XOR-gate",
    1662: "Beam emitter",
    1663: "Beam reciever",
    1664: "Health sensor",
    1665: "Angle sensor",
    1666: "Position sensor",
    1667: "Altitude sensor",
    1668: "Antenna",
    1682: "Background block",
    1683: "1*1 wedge",
    1684: "1*3 wedge",
    1685: "1*3 wedge",
    1686: "1*4 wedge",
    1687: "1*4 wedge",
    1688: "1*5 wedge",
    1689: "1*5 wedge",
    1690: "1*1 Convex curved armor",
    1691: "1*1 Convex curved armor",
    1692: "1*2 Convex curved armor",
    1693: "1*2 Convex curved armor",
    1694: "1*3 Convex curved armor",
    1695: "1*3 Convex curved armor",
    1696: "1*4 Convex curved armor",
    1697: "1*4 Convex curved armor",
    1698: "1*5 Convex curved armor",
    1699: "1*5 Convex curved armor",
    1700: "1*1 Concave curved armor",
    1701: "1*1 Concave curved armor",
    1702: "1*2 Concave curved armor",
    1703: "1*2 Concave curved armor",
    1704: "1*3 Concave curved armor",
    1705: "1*3 Concave curved armor",
    1706: "1*4 Concave curved armor",
    1707: "1*4 Concave curved armor",
    1708: "1*5 Concave curved armor",
    1709: "1*5 Concave curved armor",
    1710: "Half spike",
    1711: "Half spike",
    1712: "Spike",
    1713: "Spike",
    1714: "Spike",
    1715: "Spike",
    1716: "Spike",
    1717: "Spike",
    1718: "Spike",
    1719: "Spike",
    1720: "Spike",
    1721: "Spike",
    1722: "Round spike",
    1723: "Round spike",
    1724: "Titanium beam",
    1725: "Titanium beam",
    1726: "Titanium beam",
    1727: "Titanium beam",
    1728: "Titanium beam",
    1729: "Titanium beam",
    1730: "Titanium beam",
    1731: "Titanium beam",
    1732: "Titanium beam",
    1733: "Titanium beam",
    1734: "Titanium diamond shaped armor",
    1735: "Titanium diamond shaped armor",
    1736: "Wire connector",
    1737: "Wire connector",
    1738: "Wire connector",
    1739: "Wire connector",
    1740: "Thin diagonal beam",
    1741: "Small triangle",
    1742: "Small square",
    1743: "Diagonal beam",
    1744: "Diagonal beam",
    1745: "Half square",
    1746: "Half sharp square",
    1747: "Long small triangle",
    1748: "L-beam",
    1749: "Diagonal L-beam",
    1750: "In dented triangle",
    1751: "Out dented triangle",
    1752: "Resource source",
    1753: "Cheat laser",
    1754: "Cheat engine",
    1755: "Cheat gyroscpe",
    1756: "Cheat gravity generator",
    1757: "Cheat decelerator",
    1758: "Cheat immobility block",
    1759: "Cheat indestructibility block",
    1760: "Cheat ballast",
    1761: "Cheat force shield",
    1762: "Cheat bomb",
    1763: "Cheat structure",
    1764: "Indestructible armor",
    1765: "1*1 Indestructible wedge",
    1766: "1*2 Indestructible wedge",
    1767: "1*3 Indestructible wedge",
    1768: "1*4 Indestructible wedge",
    1769: "1*5 Indestructible wedge"
  });;
  /** prefix per game @type {{[key:number]:string|undefined}} */
  Data.prefixes = {0: "", 1: "dr0_3"};
  Data.categoriesMS = "cat_control cat_fuelandbatteries cat_engines cat_gene\
rators cat_armor cat_weapons cat_utility cat_resources cat_logic cat_structu\
ral cat_cheats !cat_decolayer Lcat_decolayer2 !cat_decolayer3 cat_editoronly\
 Xcat_hide".split(" ");
  /** @type {{[P in keyof typeof blocks]?:typeof blocks[P]}} */
  Data.temp = {};
  /** @type {ReturnType<typeof Data.parseMSDataXML>|null} */
  Data.tempMS = OC().n ? [] : null;
  /** @template {"colors"|"blocks"} T @param {T} src */
  Data.generateNames = function (src) {
    var names =
      /** Names by ID
       * @type {{length:number}&{[K in keyof DataData[T]as(DataData[T][
       * K]extends{id:number}?DataData[T][K]["id"]:DataData[T][K]extends
       * number?DataData[T][K]:0)]:K}&{[K in number as Exclude<K,
       * keyof DataData[T]>]:keyof DataData[T]|undefined}}
       */
      ({length: 0}),
      data = src === "blocks" ? blocks : colors;
    for (var p in data) {
      /** one data item: color id, block data */
      var item = data[p];
      var id = typeof item == "object" && item ? item["id"] : item;
      if (id in names && !OP.call(item, "old") && !OP.call(item, "new"))
        throw new Error("Duplicit id: " + id + " for: " + names[id]);
      names[id] = p;
      if (id >= names.length)
        names.length = id + 1;
    }
    return names;
  };
  /** @template {"colors"|"blocks"} T @param {T} src */
  Data.generateIDs = function (src) {
    var data = src === "blocks" ? blocks : colors, ids =
      /** IDs by Name is missing the undefined case, isn't 100% type safe
       * @type {{[K in keyof DataData[T]]:DataData[T][
       * K] extends {id:number}?DataData[T][K]["id"]:never}}
       */
      ({});
    for (var p in data) {
      var item = data[p];
      ids[p] = typeof item == "object" && item ? item["id"] : item;
    }
    return ids;
  };
  /** @template {keyof BlockData} T @param {T} type */
  Data.generateValues = function (type) {
    /** @type {{[key:number]:BlockData[T]|undefined}} Values by Name */
    var values = {},
      data = type === "now" ? colors : blocks,
      /** @type {BlockDataSimple[keyof BlockData&"bitmap"]} */
      val;
    for (var p in data)
      if ((val = data[p][type]) !== UDF) {
        if (data[p].id in values)
          throw new Error("Duplicit value id: " + data[p].id);
        values[data[p].id] =
          // v.0.2.20 cast because of touples, assuming shallow copy won't bug
          /** @type {BlockData[T]} */
          (val instanceof Array ? val.slice() : val);
      }
    return values;
  };
  /** @param {typeof Edit|typeof Ship} namespace */
  Data.nameMethods = function (namespace) {
    if (namespace === Edit)
      var names = ["Edit."];
    else if (namespace === Ship)
      names = ["Ship."];
    else
      return;
    var scopes = [namespace], path = "";
    function setMethodName(proprety) {
      if (scopes.indexOf(proprety) !== -1)
        return;
      if (typeof proprety == "function")
        proprety.methodName = path + p;
      else if (typeof proprety != "object")
        return;
      scopes.push(proprety);
      names.push(path + p + ".");
    }
    for (var i = 0; i < scopes.length; i++) {
      var current = scopes[i];
      path = "" + names.shift();
      for (var p in current)
        OP.call(current, p) && setMethodName(current[p]);
      path += "prototype.";
      var prototype = "prototype" in current ?
        current.prototype || null :
        null;
      for (var p in prototype)
        OP.call(prototype, p) && setMethodName(prototype[p]);
    }
  };
  Data.estimateIdentifier = new RegExp("^[^f]*function\\s+([_$a-zA-Z\\xA0-\
\\uFFFF][_$a-zA-Z0-9\\xA0-\\uFFFF]*)");
  /** @param {Function&{methodName?:string,name?:string}} fn */
  Data.getFunctionName = function (fn) {
    if (typeof fn != "function") {
      console.error(typeof fn + " is not a function!");
      return "(error)";
    }
    var s = fn.methodName || fn.name;
    return typeof s == "string" ?
      s :
      (Data.estimateIdentifier.exec(
        Function.prototype.toString.call(fn)) || ["", ""])[1];
  };
  Data.dispose = function () {
    if (!Object.keys(blocks).length)
      return "Data.blocks had already been disposed of";
    for (var p in blocks)
      if (OP.call(blocks, p))
        delete blocks[p];
    Data.generateIDs = Data.generateNames = Data.generateValues =
      Data.getData = function outdatedGenerator() {
        throw new Error("Too late, use data extracted in Block class");
      };
    Data.checkTitles = function outdatedDataCheck() {
      throw new Error("Too late, Data.blocks had been disposed of");
    };
    return "disposed of Data.blocks";
  };
  /** May throw error, use asynchronously! @throws {Error} */
  Data.checkTitles = function () {
    if (!Object.keys(blocks).length)
      throw new Error();
    var l = 0, defined = [false], blocksData = blocks;
    /** @type {number[]} */
    var errors = [];
    for (var name in blocksData)
      if (OP.call(blocksData, name)) {
        var id = blocksData[name].id;
        defined[id > l ? l = id : id] = true;
        if (id in Data.titles)
          continue;
        errors.push(id);
        if (errors.length > 5)
          continue;
        console.error("missing title of block: " + name + " id: " + id);
      }
    if (errors.length > 4) {
      var blockNames = Block.NAME || Data.generateNames("blocks");
      for (var i = errors.length, titles = {}; i-- > 0;)
        titles[errors[i]] = "__NEW__" + blockNames[errors[i]];
      for (id in Data.titles)
        if (OP.call(Data.titles, id))
          titles[id] = Data.titles[id];
      name = JSON.stringify(titles).slice(1, -1);
      console.log("{\n  " + name.replace(/"(\d+)": */g, function (m, g1) {
          return "\n  " + g1 + ": ";
        }) + "\n}");
    }
    for (; l-- > 1280;)
      if (!defined[l] && l in Data.titles)
        console.warn("title of undefined block id:" + l + " !");
    for (l > 1024 ? l = 1024 : 0; l-- > 0;)
      if (!defined[l] && l in Data.titles)
        console.warn("title of undefined block id:" + l + " !");
  };
  /** @deprecated gives acces to private blocks and colors data, not for
   * producton @param {"color"|"blocks"} [src] @param {unknown} [noWarn]
   * @throws {Error} */
  Data.getData = function (src, noWarn) {
    noWarn || console.warn("Modifying Data sources has no effect on " +
      "already initialized data. This is for modders convenience.");
    return src === "color" ? colors : blocks;
  };
  /** @param {number} firstID @param {number} [topID] */
  Data.getDataInRange = function (firstID, topID) {
    var data = {}, source = Data.getData("blocks");
    topID = typeof topID === "number" ? topID : Number.MAX_SAFE_INTEGER;
    for (var p in source)
      if (OP.call(source, p)) {
        var id = source[p].id;
        if (id >= firstID && id < topID)
          data[p] = source[p];
      }
    return data;
  };
  /** @param {unknown} data @param {number} [level=NaN] used for MS ids */
  Data.buildJSValue = function stringify(data, level) {
    /** @param {number} n */
    function toNumberNotation(n) {
      var s = "" + n, matched = /^(\-?)0(\.[0-9]+)$/.exec(s);
      if (matched)
        s = matched[1] + matched[2];
      else if (!/\./.test(s) && (matched = /000+$/.exec(s)))
        s = s.slice(0, -matched[0].length) + "e" + matched[0].length;
      return s;
    }
    /** @type {(input:string)=>string} */
    var toPrintable = window["ASCIIify"] || function toASCII(e) {
      return "\"" + e.replace(/[^\x20-\x7e]/g, function toPrintable(e) {
        return "\\x" + ("000" + e.charCodeAt(0).toString(16)).slice(-4);
      }) + "\"";
    };
    var json = "", identifier = /^[_$A-Za-z][_$A-Za-z0-9]*$/;
    level = Number(level);
    if (data instanceof Array) {
      json += "[";
      for (var i = 0; i < data.length; i++)
        json += (i ? ", " : "") + stringify(data[i], level + 1);
      json += "]";
    } else if (typeof data == "object" && data) {
      json += "{";
      for (var p in data)
        if (OP.call(data, p)) {
          json += level === 1 && p === "id" && !("new" in data) ?
            "id: " + (data[p] - 1280) + " + 1280, " :
            (identifier.test(p) ? p : toPrintable(p)) + ": " +
              stringify(data[p], level + 1) + ", ";
        }
      json = json.slice(0, -2) + "}";
    } else if (typeof data == "number") {
      json += toNumberNotation(data);
    } else if (typeof data == "string")
      json += toPrintable(data);
    else
      json += "" + data;
    return json;
  };
  Data.formatJSValue = function () {
    throw new Error("Unimplemented");
  };
  /** @param {Array} result */
  Data.buildJSONString = function (result) {
    return result.join(",").replace(/[{,] *"([^"]+)" *: *|,/g,
      function (m, g1) {
        return m === "," ? ", " : m[0] + (m[0] === "," ? " " : "") + g1 + ": ";
      }).replace(/id: *(\d+)/g, function (m, g1) {
        return "id: " + (+g1 < 1280 ? "__NEW__" : +g1 - 1280) + " + 1280";
      }) + "}";
  };
  /** @param {string} dataXML */
  Data.parseMSDataXML = function (dataXML) {
    if (typeof Document == "undefined") {
      console.error("requires Document class");
      return [];
    }
    var cut_useless = 0, doc = Document.parseHTMLUnsafe(dataXML),
      temp0 = [], temp1 = doc.querySelectorAll("PartConfig");
    for (var i = 0, types = Data.categoriesMS; i < temp1.length; i++) {
      var el = temp1[i], recps = el.querySelectorAll("ResourceCons");
      var type = (el.querySelector("EditorType") || {}).textContent ||
        "", isUsed = i >= cut_useless || cut_useless !== -1;
      if (type.slice(0, 13) === "cat_decolayer" && !isUsed)
        cut_useless = i;
      var recepies = [el].map.call(recps, function (e) {
        return [e].map.call(e.querySelectorAll("PartResource_ProdCons"),
          function (e) {
            return {
              type: (e.querySelector("ResName") || {}).textContent,
              usage: (e.querySelector("Production") || {}).textContent,
            };
          });
      });
      var stored = [];
      el.querySelectorAll("PartResource_Storage").forEach(function (e) {
        var type = "" + (e.querySelector("ResName") || {}).textContent;
        if (/Explosive|Nuclear|C5|WarpExplosive|Ballast/.test(type))
          return;
        var e1 = e.querySelector("MaxAmount") || OC();
        stored.push({type: type, capacity: Number(e1.textContent)});
      });
      temp0.push({
        name: (el.querySelector("PartID") || {}).textContent,
        id: (el.querySelector("SpriteID") || {}).textContent,
        old: (el.querySelector("OldID") || {}).textContent,
        type: type,
        title: (el.querySelector("EditorName") || {}).textContent,
        weight: (el.querySelector("Mass") || {}).textContent,
        storage: stored,
        recepies: recepies,
        resources: recepies[0]
      });
    }
    return temp0.sort(function (a, b) {
      return types.indexOf(a.type) - types.indexOf(b.type);
    });
  };
  /** @param {(content:string)=>void} callback */
  Data.loadTextFile = function (callback) {
    if (typeof Save != "function" && !Save.getStringContent)
      return console.error("requires editor.js initialized");
    var input = EL("input");
    input.type = "file";
    input.multiple = true;
    input.onchange = function () {
      if (input.files && input.files[0])
        Save.getStringContent(callback, input.files[0]);
    };
    input.click();
  };
  /** doesn't work in localhost environment, intentionally unsafe!
   * @param {typeof Data.temp|null} data @param {string} tag
   * @param {string} [key] @throws @see {Data.tempMS} @see {Data.temp} */
  Data.addMSDataProperty = function (data, tag, key) {
    if (!Data.tempMS)
      return console.error("Data.xml wasn't loaded into Data.tempMS");
    var prop = key || tag;
    if (!/^(weight|resources|recepies)$/.test(prop))
      console.warn("values are assinged as numbers");
    data = data || Data.getDataInRange(1280);
    Data.tempMS.forEach(function (e) {
      if (e[tag] !== UDF && e.name && e.name in data)
        switch (prop) {
          case "resources":
            if (e.recepies.length !== 1) {
              data[e.name][prop] = e.storage;
              break;
            }
            e[tag].forEach(function (e) {
              e.type += "";
              e.usage = -e.usage;
            });
            data[e.name][prop] = e[tag].concat(e.storage);
            break;
          case "recepies":
            if (e.recepies.length > 1)
              data[e.name][prop] = e[tag].map(function (e) {
                e.forEach(function (e) {
                  e.type += "";
                  e.usage = -e.usage;
                });
                return e;
              });
            break;
          default:
            data[e.name][prop] = +e[tag];
        }
    });
    return data;
  };
  /** @param {(data:typeof Data.tempMS)=>typeof Data.temp} callback */
  Data.generateMSData = function (callback) {
    var generated = OC().n ? Data.temp : null;
    /** @param {typeof Data.tempMS} dataMS */
    function handleData(dataMS) {
      generated = callback(dataMS) || Data.temp;
      console.log(Data.buildJSValue(generated, 0));
    }
    Data.tempMS ?
      handleData(Data.tempMS) :
      Data.loadTextFile(function (content) {
        handleData(Data.tempMS = Data.parseMSDataXML(content));
      });
    return function () {
      return generated;
    };
  };
  Data.db1BuildDataOptions = Object.freeze({
    paintsAsString: true,
    normalCaseNames: true,
    fixAll: true,
    fixManufacterer: true,
    fixContainer: true
  });
  /** @param {{[K in keyof db1DataOptions]?:boolean}} [options] */
  Data.buildDB1DataJSON = function (options) {
    /** @param {number} n */
    function formatFloat (n) {
      var string = "" + n;
      if (!/\./.test(string))
        string += ".0";
      return +string === n ? string : "" + n;
    }
    options = options && options.fixAll ?
      Data.db1BuildDataOptions :
      options || OC();
    var blocksData = "{", names = [], colorToPAint = {"Light Blue": 2,
      "White": -1, "Dark Gray": 1, "Orange": 3, "Red": 4, "Lime": 5,
      "Yellow": 6, "Light Gray": 8, "Fuel": 11, "Wine": 12, "Wood": 13,
      "Container": 14}, startingItems = {Connector: 1, Core: 1,
      Hinge: 1, "Momentum Wheel": 1, Seperator: 1, "Simple Thruster": 2,
      "Small Battery": 2, "Small Crate": 2, "Small Fuel Tank": 2,
      "Structure Block": 1, "T1 Battery": 1, "T1 Block": 2,
      "T1 Drill": 1, "T1 Gatling Gun": 1, "T1 Mining Laser": 1,
      "T1 Nano Healer": 1, "T1 Pulse Laser": 1, "T1 Blaster": 1,
      "T1 Rocket Launcher": 1, "T1 Solar Panel": 1, "T1 Wedge": 2};
    // v.0.2.38 1024 up to 1060 is range of db1 blocks
    if (Block.NAME.length < 1061)
      return console.error("Block.data don't have range for db1");
    for (var id = 1024; id < 1061; id++)
      Block.NAME[id] ?
        names.push(Block.NAME[id]) :
        console.log("missing definition for " + Block.TITLE);
    names.sort(function (a, b) {
      return a > b ? 1 : a === b ? 0 : -1;
    }).forEach(function (name) {
      var id = Block.ID[name], color = name.slice(0, 5) === "Glass" ?
        color = "Light Blue" :
        name === "Camera Block" ?
          color = "White" :
          name === "Medium Battery" ?
            color = "Dark Gray" :
            Color.getDefault(name), category = Block.CATEGORY[id];
      blocksData += JSON.stringify(options.normalCaseNames ?
          name :
          name.toLowerCase().replace(/ /g, "-")) +
        ":{\"category\":" + JSON.stringify(!options.fixContainer &&
          category === "containers" ? "container" : category) +
        ",\"defaultPaint\":" + (options.paintsAsString ?
          JSON.stringify(color) :
          colorToPAint[color] || -1) +
        ",\"description\":" + JSON.stringify(Block.DESCRIPTION[id]) +
        ",\"integrity\":" + formatFloat(Block.STRENGTH[id] || 0) +
        ",\"mass\":" + formatFloat(Block.WEIGHT[id] || 0) +
        ",\"price\":" + (Block.COST[id] || 0) +
        ",\"startingStock\":" + (startingItems[name] || 0) +
        ",\"manufact" + "eu"[Number(options.fixManufacterer) || 0] +
        "rer\":" +JSON.stringify(Block.MANUFACTURER[id]) + "},";
    });
    //-return JSON.stringify(blocksData);
    return blocksData.slice(0, -1) + "}";
  };
  return Data;
})();

/** @typedef {Block|LogicBlock} ShipBlock */
/**
 * @callback LExec @param {Logic<2|3>[]} arg
 * @param {LogicBlock} block @param {Ship} ship @returns {void} */
/**
 * @template {0|1|2|3} T
 * @param {T} type @param {number} x @param {number} y as definition
 * x, y is position relative to middle, else used by rendering method,
 * pairs is initialized -1 or [] depending on type, owner is null
 * for logigs documentation/data @see {Logic.VALUE} */
function Logic(type, x, y) {
  /** 0|1 = input, has only index reference to source, 2|3 = output
   * @type {T} */
  this.type = type;
  this.x = x;
  this.y = y;
  this.pairs =
    /** @type {T extends 0|1?number:number[]} reference(s) to connected */
    (type > 1 ? [] : -1);
  /** @type {ShipBlock|null} */
  this.owner = null;
  /** each output node has value, for input nodes it's undefined */
  this.value =
    /** @type {T extends 2?boolean:T extends 3?number:undefined} */
    (type & 1 ? 0 : false);
  Object.seal(this);
}
// Logic static properties
Logic.dashOff = 0;
/** specifies when logic nodes and connections should be rendered */
Logic.rend = !1;
/** @param {...{k:number,x:number,y:number}[]|string|number|LExec} args */
Logic.generateLogic = function () {
  /** @type {{[key:number]:Logic[]&{exec:LExec|LExec&safe}|undefined}} */
  var map = {},
    /** @type {{k:0|1|2|3,x:number,y:number}[][]} */
    defs = [],
    /** @type {LExec} */
    func = function (arg, block) {},
    /** @constant */
    AT = " at Logic.generateLogic.";
  /** @param {{k:0|1|2|3,x:number,y:number}[]|string} arg */
  function setLogic(arg) {
    if (typeof arg == "function")
      return void (func = arg);
    if (arg === UDF)
      return console.warn("Found \"undefined\" type" + AT);
    var nodesDef = typeof arg == "string" ?
      defs[Number(arg)] :
      defs[defs.length] = arg,
      nodes = [];
    (map[l++] = nodes =
      /** @type {Logic[]&{exec:LExec|LExec&safe}} */
      (nodes)
    ).exec = func;
    for (var i = 0; i < nodesDef.length;) {
      var def = nodesDef[i++];
      nodes.push(Object.freeze(new Logic(def.k, def.x / 2, def.y / -2)));
    }
  }
  for (var i = 0, l = 690, a = arguments; i < a.length; i++)
    typeof a[i] == "number" ?
      l = a[i] :
      OP.call(map, l) ?
        console.error("Property ", l++, "already exists" + AT) :
        setLogic(a[i]);
  return map;
};
/** 738, 739, 740, 741, 742, 743, 744, 745 Thrusters @type {LExec} */
Logic.execThruster = function (arg, block) {
  console.log("execThruster",
    block.getPhysics().reporter = arg[0].value ? "ON" : "OFF");
};
/** 770: Drill, 771: Cannon, 772: Rotary Cannon, 773: Plasma Cannon
 * 774: Pulse Laser, 775: Beam Laser, 791, ... @type {LExec} */
Logic.execToolBlock = function (arg, block) {
  block.getPhysics().reporter = arg[0].value ? "ON" : "OFF";
};
/** 790: Hinge, 792: Piston @type {LExec} */
Logic.execPistonHinge = function (arg, block) {
  block.getPhysics().reporter = "" + arg[0].value;
};
/** 802: Constant On Signal @type {LExec} */
Logic.execConstantTrue = function (arg, block) {
  console.log("execConstantTrue", arg[0].value = true);
  block.getPhysics().reporter = "" + arg[0].value;
};
/** 803: Control Block @type {LExec} */
Logic.execControlBlock = function (arg, block) {
  var custom = block.properties.customParameter || [];
  console.log("execControlBlock", arg[0].value =
    ship.getPhysics().selectedInputs.indexOf("" + custom[0]) !== -1);
  block.getPhysics().reporter = "" + arg[0].value;
};
/** 804: AND Gate @type {LExec} */
Logic.execANDGate = function (arg, block) {
  console.log("execANDGate",
    arg[2].value = arg[0].value && arg[1].value);
  block.getPhysics().reporter = "" + arg[2].value;
};
/** 805: NAND Gate @type {LExec} */
Logic.execNANDGate = function (arg, block) {
  console.log("execNANDGate",
    arg[2].value = !(arg[0].value && arg[1].value));
  block.getPhysics().reporter = "" + arg[2].value;
};
/** 806: OR Gate @type {LExec} */
Logic.execORGate = function (arg, block) {
  console.log("execORGate",
    arg[2].value = arg[0].value || arg[1].value);
  block.getPhysics().reporter = "" + arg[2].value;
};
/** 807: NOR Gate @type {LExec} */
Logic.execNORGate = function (arg, block) {
  console.log("execNORGate",
    arg[2].value = !(arg[0].value || arg[1].value));
  block.getPhysics().reporter = "" + arg[2].value;
};
/** 808: XOR Gate @type {LExec} */
Logic.execXORGate = function (arg, block) {
  console.log("execXORGate",
    arg[2].value = arg[0].value !== arg[1].value);
  block.getPhysics().reporter = "" + arg[2].value;
};
/** 809: XNOR Gate @type {LExec} */
Logic.execXNORGate = function (arg, block) {
  console.log("execXNORGate",
    arg[2].value = arg[0].value === arg[1].value);
  block.getPhysics().reporter = "" + arg[2].value;
};
/** 810: NOT Gate @type {LExec} */
Logic.execNOTGate = function (arg, block) {
  console.log("execNOTGate",
    arg[1].value = !arg[0].value);
  block.getPhysics().reporter = "" + arg[1].value;
};
/** 813: Constant Number @type {LExec} */
Logic.execConstantNumber = function (arg, block) {
  var custom = block.properties.customParameter || [];
  console.log("execConstantNumber", arg[0].value = +custom[0]);
  block.getPhysics().reporter = "" + arg[0].value;
};
/** Unimplemented LogicBlock execution @type {LExec} */
Logic.execUnimplemented = function (arg, block) {
  block.getPhysics().reporter = "X";
};
/** 818: Numerical Inverter @type {LExec} */
Logic.execNumericalInverter = function (arg, block) {
  console.log("execNumericalInverter", arg[1].value = -arg[0].value);
  block.getPhysics().reporter = "" + arg[1].value;
};
/** 819: Clamp @type {LExec} */
Logic.execClamp = function (arg, block) {
  var val = +arg[0].value,
    custom = block.properties.customParameter || [];
  console.log("execClamp", arg[1].value = val < +custom[0] ?
    +custom[0] :
    val > +custom[1] ?
      +custom[1] :
      val);
  block.getPhysics().reporter = "" + arg[1].value;
};
/** 820: Abs @type {LExec} */
Logic.execAbs = function (arg, block) {
  console.log("execAbs", arg[1].value = Math.abs(+arg[0].value));
  block.getPhysics().reporter = "" + arg[1].value;
};
/** 821: ThresholdGate @type {LExec} */
Logic.execThresholdGate = function (arg, block) {
  var val = +arg[0].value,
    custom = block.properties.customParameter || [];
  console.log("execThresholdGate", arg[1].value = val < +custom[0] ?
    +custom[0] :
    val > +custom[1] ?
      +custom[1] :
      val);
  block.getPhysics().reporter = "" + arg[1].value;
};
/** 822: Numerical Switchbox @type {LExec} */
Logic.execNumericalSwitchbox = function (arg, block) {
  arg[3].value = arg[0].value ?
    +arg[2].value :
    +arg[1].value;
  console.log("execNumericalSwitchbox", arg[3].value);
  block.getPhysics().reporter = "" + arg[3].value;
};
/** 823: FUNCTION BLOCK @type {LExec} */
Logic.execFunctionExpensive = function (arg, block) {
  console.error("Screw you NCalcJS (for now)!");
};
/** 824: Memory Register @type {LExec} */
Logic.execMemoryRegister = function (arg, block) {
  arg[3].value = arg[1].value ?
    0 :
    arg[0].value ?
      arg[2].value :
      arg[3].value;
  console.log("execMemoryRegister", arg[3].value);
  block.getPhysics().reporter = "" + arg[3].value;
};
/** 825: Gauge, 826: Dial, 827: Digital Display @type {LExec} */
Logic.execDisplays = function (arg, block) {
  block.getPhysics().reporter = "" + arg[0].value;
};
Logic.execPushToToggle =
  /** 828: Push To Toggle @type {LExec&{toggled?:boolean}} */
  (function (arg, block) {
    if (arg[0].value !== Logic.execPushToToggle.toggled)
      arg[1].value = !arg[1].value;
    block.getPhysics().reporter = "" + arg[1].value;
  });
Logic.execPushToToggle.toggled = false;

/** Older instances of Logics comments/documenting for comparsion
 * v.0.1.20.3: blob/1ed349b2230ddd8f3b64a6cd082d10fe7eeaeedc/assets/code.js
@see https://github.com/KaaBEL/.d1r.dbv/blob/1ed349b2230ddd8f3/assets/code.js
 * v.0.1.22: blob/1392589299b68fb61c1a87bc7e4616f6d20af75d/assets/code.js
@see https://github.com/KaaBEL/.d1r.dbv/blob/1392589299b68f/assets/code.js */
/** entire oject is frozen */
Logic.VALUE = Object.freeze(Logic.generateLogic(
  Logic.execThruster,
  // def0
  738, [{k: 0, x: 0, y: 0}],
  // def1
  [{k: 0, x: 0, y: 1}, {k: 1, x: 0, y: -1}],
  "1", "1", "0", "1", "1", "1",
  /** 746: Reaction Wheel */
  Logic.execUnimplemented,
  // def2
  746, [{k: 1, x: 0, y: 0}],
  Logic.execToolBlock,
  // def3
  770, "0", "0", "0", "0", "0", "0", 789, [{k: 0, x: 0, y: 2}],
  Logic.execPistonHinge,
  "2",
  Logic.execToolBlock,
  "0",
  Logic.execPistonHinge,
  "2",
  Logic.execToolBlock,
  795, "0", 798, "0", "0",
  Logic.execConstantTrue,
  // def4
  802, [{k: 2, x: 0, y: 0}],
  Logic.execControlBlock,
  "4",
  Logic.execANDGate,
  // def5
  [{k: 0, x: -1, y: -1}, {k: 0, x: -1, y: 1}, {k: 2, x: 1, y: 0}],
  Logic.execNANDGate,
  "5",
  Logic.execORGate,
  "5",
  Logic.execNORGate,
  "5",
  Logic.execXORGate,
  "5",
  Logic.execXNORGate,
  "5",
  Logic.execNOTGate,
  // def6
  [{k: 0, x: -1, y: 0}, {k: 2, x: 1, y: 0}],
  Logic.execUnimplemented,
  "0",
  "6",
  Logic.execConstantNumber,
  // def7
  [{k: 3, x: 0, y: 0}],
  Logic.execUnimplemented,
  "7", "7", "7",
  // GPS Sensor
  // def8
  [{k: 3, x: -1, y: 0}, {k: 3, x: 1, y: 0}],
  Logic.execNumericalInverter,
  // def9
  [{k: 1, x: -1, y: 0}, {k: 3, x: 1, y: 0}],
  Logic.execClamp,
  "9",
  Logic.execAbs,
  "9",
  Logic.execThresholdGate,
  // def10
  [{k: 1, x: -1, y: 0}, {k: 2, x: 1, y: 0}],
  Logic.execNumericalSwitchbox,
  // def11
  [
    {k: 0, x: -1, y: -1},
    {k: 1, x: -1, y: 1},
    {k: 1, x: 1, y: 1},
    {k: 3, x: 1, y: -1}
  ],
  Logic.execUnimplemented,
  // def12
  [
    {k: 1, x: -1, y: -1},
    {k: 1, x: -1, y: 1},
    {k: 1, x: 1, y: 1},
    {k: 3, x: 1, y: -1}
  ],
  // def13
  [
    {k: 0, x: -1, y: -1},
    {k: 0, x: -1, y: 1},
    {k: 1, x: 1, y: 1},
    {k: 3, x: 1, y: -1}
  ],
  "2", "2", "2", "6"
  // , 692, [{k: 1, x: -1, y: -1}, {k: 3, x: 1, y: 1}]
  ));
// (v.0.1.20.2) I might've accidently screw this method up so much
// this method is supposed to be the initialize default, not
// Logic(property).fromObject at the same time... BRUH
// (v.0.1.42) IDEA for logics system to just use references to block
// and optionally specify nth node, each block then must know its index
/** @TO_DO Logics rework update ^ */
/** addDefault but for Logic - if property contains nodeIndex data it
 * will use them to reassemble these connections, to reassamble them
 * properly Logic.reassemble must be used on completed blocks, otherwise
 * be aware of and make sure to not have nodeIndex property on new block!
 * @param {string|number} name @param {safe} property
 * @param {(Logic<any>|undefined)[]} logics
 * it is the global Logic.nodes or ship.prop.nodeList
 * @param {Block[]} blocks */
Logic.addLogic = function (name, property, logics, blocks) {
  /** (new) DBV property nodeIndex(es) contains (not yet) references to
   * logic node indexes of logics (fresh nodeList) @type {number[]} */
  var ni = [],
    logicDef = Logic.VALUE[typeof name == "number" ?
      name :
      Block.ID[name]
    ],
    /** @type {(number|undefined)[]} */
    nodeIndex = property.nodeIndex instanceof Array ?
      property.nodeIndex :
      property.nodeIndex = [];
  if (!logicDef)
    return property;
  for (var i = logicDef.length, l = 1; i-- > 0; ni[i] = index) {
    // prepare not taken index
    while (logics[l])
      l++;
    var n = 0, node = new Logic(logicDef[i].type, 0, 0);
    // this works with the old savefiles logic, new is converted to it
    /** @type {number} */
    // BE AWARE nodeIndex is nor DBV property here, it's old format
    // connections references like extracted from control property
    var index = nodeIndex[i] || 0, item = logics[index];
    // logicDef defines what node is going to be specified/listed
    if (logicDef[i].type > 1) {
      // ^if it is output it will later or might already be referenced
      // by input, so it needs to be replaced to presented index
      // index is not taken
      if (!item) {
        logics[index || (index = l)] = node;
        continue;
      }
      // 'huh!' case check (checking for unsupposed wierd case)
      if (typeof index != "number" || index < 1)
        console.error("logics contain property with non-number key" +
          " or less then 1, at Logic.addLogic().");
      // index being already taken by another output
      if (item.pairs instanceof Array) {
        console.warn("Two output nodes with identical index" +
          ", at Logic.addLogic().");
        continue;
      }
      // index (var item) can be taken only by input now
      // move the input to not taken index
      logics[l] = item;
      // find 'owner' block to update nodeIndex reference to its node
      blocks.some(function (e) {
        var niCheck = e.properties && e.properties.nodeIndex;
        if (niCheck instanceof Array) {
          (n = niCheck.indexOf(index)) < 0 ? 0 : niCheck[n] = l;
          return n >= 0;
        }
      });
      logics[index] = node;
      continue;
    }
    // else it is input
    node.pairs = index || -1;
    // else just take first unassigned index for input
    logics[index = l] = node;
    // there's the requirement of Logic.reassemble to be used
    // due to the lack of blocks list while blocks are under construcion
  }
  property.nodeIndex = ni;
  return property;
};
/** @param {Block[]} blocks @param {(Logic<any>|undefined)[]} [logics] */
Logic.reassemble = function (blocks, logics) {
  if (logics && logics.length)
    for (var i = blocks.length; i-- > 0;) {
      var arr = blocks[i].properties.nodeIndex || [];
      for (var j = arr.length; j-- > 0;) {
        var n = arr[j], node = logics[n];
        if (!node)
          continue;
        // assign reference to 'owner' Block
        node.owner = blocks[i];
        // if the node of a block is input and it is connected tp output
        if (node.pairs instanceof Array || !(node = logics[node.pairs]))
          continue;
        // add reference to the paired output
        node.pairs instanceof Array ? node.pairs.indexOf(n) === -1 &&
          node.pairs.push(n) : console.error("Paired input with input," +
            " at Logic.reassemble.");
      }
    }
  return blocks;
};
/** removes all nodes of inputed block and removes their connections
 * @param {Block} block @param {(Logic<any>|undefined)[]} logics */
Logic.removeLogic = function (block, logics) {
  /** NOTE that nodeIndex is not checked with Logic node definition
   * and will blindly go through all nodeList indexes inside nodeIndex */
  var ni = block.properties.nodeIndex || [];
  for (var i = ni.length; i-- > 0;) {
    var node = logics[ni[i]] || {pairs: -1};
    delete logics[ni[i]];
    if (typeof node.pairs == "number") {
      var pairs = logics[node.pairs];
      if (pairs) {
        pairs.pairs instanceof Array ?
          delete pairs.pairs[pairs.pairs.indexOf(ni[i])] :
          console.error("Input connected to input.");
      } else if (node.pairs !== -1)
        console.error("Connection to missing node.");
      continue;
    }
    for (var j = node.pairs.length; j-- > 0;)
      if (!(pairs = logics[node.pairs[j]]))
        console.error("Connection to missing node.");
      else
        pairs.pairs instanceof Array ?
          console.error("Output connected to output.") :
          pairs.pairs = -1;
  }
};
// removed suspiciosly useless code v.0.1.51
/** @param {Ship} ship is directly related with Logic.execs */
Logic.expensiveExec = function (ship) {
  var nodeList = ship.prop && ship.prop.nodeList || [];
  for (var i = 0, blocks = ship.blocks; i < blocks.length; i++) {
    var o = blocks[i], logic = Logic.VALUE[Block.ID[o.internalName]];
    if (!logic)
      continue;
    /** @type {Logic<2|3>[]} */
    var arg = [], block = o instanceof LogicBlock && o ||
      (blocks[i] = o = new LogicBlock(o, i, nodeList));
    // Get corresponding inputs/outputs for the operation
    for (var j = logic.length; j-- > 0;) {
      var node = nodeList[block.properties.nodeIndex[j]];
      if (!node)
        console.error("Index: " + j + " is missing from nodeList.");
      else if (node.owner !== o)
        console.error(node.owner instanceof LogicBlock ?
          "missing or wrong node.owner!?" :
          "node.owner is not LogicBlock!?");
      else if (node.pairs instanceof Array)
        // own output nodes are used as place for result logic.type: 2|3
        arg[j] = node;
      else {
        // own inputs use the value of output node they are connected with
        // since it's where the connected logic block stores its result
        var pairs = nodeList[node.pairs];
        arg[j] = pairs && (pairs.type === 2 || pairs.type === 3 ||
          +console.log("Connected node is not an output node!")) ?
          pairs :
          new Logic(
            /** @type {2|3} */
            (node.type + 2 & 3),
            0,
            0
          );
      }
    }
    logic.exec(arg, block, ship);
  }
};
// Logic.checkNodeOwners unused code removed in v.0.2.7

/** @namespace @typedef {never} Color @returns {never} */
function Color() {
  throw new TypeError("Illegal constructor");
}
/** object is frozen */
Color.NAME = Object.freeze(Data.generateNames("colors"));
/** object is frozen */
Color.ID = Object.freeze(Data.generateIDs("colors"));
/** object is frozen */
Color.NOW = Object.freeze(Data.generateValues("now"));
/** 10:Lololipop replacement, 15:Steel replacement */
Color.db1ToDb3 = Object.freeze({
  0: "White", 1: "Dark Gray", 3: "Light Blue", 4: "Orange", 5: "Red",
  6: "Lime", 7: "Yellow", 8: "Festive Red", 9: "Light Gray",
  10: "Red Hazard Stripes", 11: "Yellow Hazard Stripes", 12: "Fuel",
  13: "Wine", 14: "Wood", 15: "White Hazard Stripes", 16: "Purple",
  17: "Pink", 18: "Festive Green", 19: "Festive Duck"
});
/** @param {string} name @returns {Colors} */
Color.getDefault = function getColor(name) {
  if (/Hydrogen Thruster|Simple Thruster|Momentum/.test(name))
    return "Yellow";
  if (/Wheel|Battery|__placeholder84[456]__|Dynamo/.test(name))
    return "Light Gray";
  if (/Weight|Armou?r|Camera Block|T2 [BW]/.test(name))
    return "Dark Gray";
  if (/Hydrogen Tank|Small Fuel/.test(name))
    return "Fuel";
  if (/Drill|Storage Rack|Mining Laser/.test(name))
    return "Orange";
  if (/Ion Thruster/.test(name))
    return "Lime";
  if (/__placeholder776__|Afterburner/.test(name))
    return "Red";
  if (/Medium Fuel/.test(name))
    return "Wine";
  if (/Medium Crate/.test(name))
    return "Container";
  if (/Small Crate/.test(name))
    return "Wood";
  var id = Block.ID[name];
  if ((id > 1279 && id < 2048) || Color.colorlessRegexp.test(name))
    return null;
  return "White";
};
Color.colorlessRegexp = new RegExp("Struct|Glass Block|Glass Wedge|Sol\
ar Block|Solar Panel|Hinge|Piston|Ghost Block|Gauge|Dial|Digital Displ\
ay|__placeholder(?:84[0-26-9]|85[0-3])__");

/** @typedef {()=>Physics.Ship} initShipPhysics */
/** class is frozen Block Physics */
function Physics() {
  this.reporter = "";
  Object.seal(this);
}
// Only the Physics class initially, better classification system
// should be decided after
// /** class is frozen Block Physics */
// Physics.Block = PShip function () {
//   this.enabled = false;
// };
/** initPhysics is executed in context of Block constructor, the brackets
 * keep ts from asssiming it's PBlock property and uses its (this)context
 * @readonly @this {Block} @type {()=>Physics} *///@ts-expect-error
Physics.INIT = function initBlockPhysics() {
  var blockPhysics = new Physics();
  if (this instanceof Block)
    this.getPhysics = function () {
      return blockPhysics;
    };
  return blockPhysics;
};
/** @readonly *///@ts-expect-error
Physics.rend = {reporter: false};
/** @readonly class is frozen Ship Physics @param {Ship} ship */
Physics.Ship = function PShip(ship) {
  /** @type {string[]} list of selected inputs (checked checkbox) */
  this.selectedInputs = [];
};
/** @type {initShipPhysics} @readonly *///@ts-expect-error
Physics.Ship.INIT = (function initShipPhysics() {
  if (!(this instanceof Ship))
    throw new TypeError("initShipPhysics used not on Ship.");
  var shipPhysics = new Physics.Ship(this);
  this.getPhysics = function () {
    return shipPhysics;
  };
  return shipPhysics;
});
Object.freeze(Object.freeze(Physics).Ship);

/** @typedef {{buffer:Uint8Array,i:number,j:number}} Binary */
/** @typedef {typeof Bin.huffmanType} HuffmanTree dynamic concept */
/** @typedef {HuffmanTree|Error} HuffmanResult */
/**
 * @typedef {Uint8Array|Uint16Array|Uint32Array|Int8Array|Int16Array|
 * Int32Array|Float32Array|Float64Array|Uint8ClampedArray} BufferArrays
 */
// Bin experiments with encoding codebase, now allowing for binary data
// encoding operatinos on any amount of Uint8Array instances simultaneously.
// For file formats and larger en/decoding units there's development
// of concept for warnings+errors handling without throwing exceptions
/** Binary operarions for byte[] @param {ArrayBuffer} [buffer] _3h */
function Bin(buffer) {
  this.buffer = buffer instanceof ArrayBuffer ?
    new Uint8Array(buffer)
    : new Uint8Array(0);
  this.i = this.j = 0;
  /** @type {Array|BufferArrays|string} */
  this.output = [];
  var self = this;
  this.push = function () {
    var args = [].slice.call(arguments);
    return Array.prototype.push.apply(self.output, args);
  };
  Object.seal(buffer);
}
/** @param {number} length size of new ArrayBuffer */
Bin.prototype.resize = function (length) {
  var resized = new Uint8Array(length);
  resized.set(this.buffer.slice(0, length));
  return resized;
};
Bin.huffmanConstructor = Uint16Array;
Bin.huffmanType = new Bin.huffmanConstructor(0);
/** @type {HuffmanResult} */
Bin.huffmanLitLen = new Error("Uninitialised");
/** @type {HuffmanResult} */
Bin.huffmanDist = new Error("Uninitialised");
/** read next bit MSB-first @param {Binary} bin */
Bin.rBit = function gBit(bin) {
  var b_int = (bin.buffer[bin.i] & 1 << bin.j) >> bin.j;
  if (++bin.j > 7) {
    bin.j = 0;
    bin.i++;
  }
  return b_int;
};
/** read max 24 next l bits @param {Binary} bin @param {number} [l=2] */
Bin.rMsbfBitsOld = function gBitsMSBfFast(bin, l) {
  var mj = bin.j, b_int = 0, buffer = bin.buffer;
  l || (l = 2);
  if (l + bin.j > 8) {
    b_int = buffer[bin.i++] & 255 << bin.j;
    l -= 8 - bin.j;
    bin.j = 8;
    while (l > 8) {
      b_int += (buffer[bin.i++] << bin.j);
      l -= 8;
      bin.j += 8;
    }
    b_int += (buffer[bin.i] & 255 >>> (8 - l)) << bin.j;
  } else
    b_int += buffer[bin.i] & 255 >>> (8 - l) << bin.j;
  b_int >>>= mj;
  if ((bin.j = (bin.j & 7) + l) > 7) {
    bin.i++;
    bin.j = 0;
  }
  return b_int;
};
/** read max 32 next [`length`=2] bits
 * @param {Binary} bin @param {number} [length=2] */
Bin.rMsbfBits = function (bin, length) {
  var offset = bin.j, b_int = 0, buffer = bin.buffer;
  length || (length = 2);
  b_int = buffer[bin.i] >>> offset & 0xffffffff >>> 32 - length;
  length -= (offset = 8 - bin.j);
  while (length > 0) {
    b_int |= (buffer[++bin.i] & 0xffffffff >>> 32 - length) << offset;
    length -= 8;
    offset += 8;
  }
  if (!length)
    bin.i++;
  bin.j = (length > 0 ? offset : 8) + length & 7;
  return b_int >>> 0;
};
/** read next `length` bytes @param {Binary} bin @param {number} length */
Bin.rMsbf = function gMSBfirst(bin, length) {
  var n = 0, buffer = bin.buffer;
  while (length-- > 0)
    n = n * 256 + (buffer[bin.i++] & 255);
  return n;
};
/** read next `length` bytes @param {Binary} bin @param {number} length */
Bin.rLsbf = function (bin, length) {
  var n = bin.buffer[bin.i++], m = 1;
  while (--length > 0)
    n = n + (bin.buffer[bin.i++] & 255) * (m = m * 256);
  return n;
}
/** write `n` into max 32 next `length` bits
 * @param {Binary} bin @param {number} length @param {number} n */
Bin.wMsbfBits = function wBitsMSBfFast(bin, length, n) {
  var buffer = bin.buffer;
  buffer[bin.i] |= n << bin.j;
  n >>>= 8 - bin.j;
  if (length + bin.j > 8) {
    length -= 8 - bin.j;
    bin.j = 0;
    bin.i++;
    while (length > 7) {
      buffer[bin.i++] |= n;
      n >>>= 8;
      length -= 8;
    }
    buffer[bin.i] |= n;
    n >>>= length;
  }
  bin.j += length;
  buffer[bin.i] &= 255 >>> 8 - bin.j;
  if (bin.j > 7) {
    bin.i++;
    bin.j = 0;
  }
  // value of spare bits
  return n;
};
/** [set to `n` and] get 1 byte at `index`
 * @type {{(bin:Binary,index:number):number
 * <T extends any>(bin:Binary,index:number,n:T):T}}
 */
Bin.sgByte = function (bin, index) {
  if (!(index in bin.buffer))
    return arguments[2];
  if (arguments.length > 2) {
    bin.buffer[index] = arguments[2] & 255;
    return arguments[2];
  }
  return bin.buffer[index] & 255;
};
/** create Huffman codes tree
 * @param {number[]} arr generator input @returns {HuffmanResult} */
Bin.createHuffman = function (arr) {
  // just bit depths, example arr: [0, 1, 3, 3, 2]
  function f0() {
    v++;
    if (arr[p] === i)
      rNextBitCodes = function f0ToTree() {
        n++;
        if (arr[p] !== i) {
          addCodesToTree();
          rNextBitCodes = f0;
        }
      };
  }
  // pairs bit depths and amount of repeats, ex. arr: [1, 1, 1, 3, 2, 2, 1]
  function f1() {
    v += arr[p - 1];
    if (arr[p++] === i)
      rNextBitCodes = function f1ToTree() {
        n += arr[p - 1];
        if (arr[p++] !== i) {
          addCodesToTree();
          rNextBitCodes = f1;
        }
      };
  }
  function aCodesLength(a) {
    var b = bitLengths[arr[i]];
    bitLengths[arr[i++]] = b ? b + a : a;
  }
  // n = nodes, p = position in arr +calculation of summed resulting tree
  // and bitLenghts length
  var bitLengths = [], i = 1, n = 0, p = 0, rNextBitCodes;
  if (arr[0]) { 
    for (; i < arr.length; i++)
      aCodesLength(arr[i + 1]);
    rNextBitCodes = f1;
  } else {
    while (i < arr.length)
      aCodesLength(1);
    rNextBitCodes = f0;
  }
  bitLengths[0] = 0;
  // calculating sum of nodes, max 8192
  for (i = bitLengths.length; i > 0;)
    if (bitLengths[--i] === UDF)
      n += p = (p + 1 >> 1) + (bitLengths[i] = 0);
    else
      n += p = (p + 1 >> 1) + bitLengths[i];
  // number_of_nodes check
  if (n > 0x2000)
    return new Error("tripped over number_of_nodes check");
  var tree = new Bin.huffmanConstructor(n),
    path = new Bin.huffmanConstructor(bitLengths.length),
    /** value for path ends */
    v,
    /** depth in path */
    d = 0,
    /** current last node */
    l,
    /** current position in tree */
    pos = 0;
  bitLengths.push(0);
  var addCodesToTree = function () {
    while (pos < i)
      path[++d] = pos++;
    // reference to next
    tree[pos - 1] |= 0x8000;
    tree[pos] = v++;
    l = pos + 1;
    n--;
    addCodesToTree = function () {
      while (n-- > 0) {
        // go back while needed
        while (path[d] & 0x8000)
          d--;
        if (d === 0)
          return !1;
        tree[path[d]] |= l;
        // set to 1
        path[d] |= 0x8000;
        // forward while needed (adds 0s to tree)
        while (d < i)
          path[++d] = l++;
        // if set to 1
        if ((pos = path[d]) & 0x8000)
          tree[pos & 0x3fff] |= 0x4000 | l;
        else
          tree[pos & 0x3fff] = 0x8000;
        tree[l++] = v++;
      }
      n = 0;
    };
    addCodesToTree();
  };
  for (i = 1; i < bitLengths.length; i++)
    if (bitLengths[i] > 0) {
      for (v = -1, p = 0, n = 0; ++p <= arr.length;)
        rNextBitCodes();
    }
  return tree;
};
/** read Huffman code @param {Binary} bin @param {HuffmanTree} tree */
Bin.readHuffman = function (bin, tree) {
  var n = 0, p = 0;
  while (bin.i < bin.buffer.length)
    if (Bin.rBit(bin)) {
      n = (p = tree[n]) & 0x3fff;
      if (p & 0x4000)
        return tree[n];
    } else if (tree[n++] & 0x8000)
      return tree[n];
  throw new Error("Huffman code path did not end properly.");
};
/** @param {Bin} bin */
Bin.readUncompressed = function (bin) {
  if (bin.j > 0) {
    bin.i++;
    bin.j = 0;
  }
  var LEN = Bin.rLsbf(bin, 2);
  if ((~LEN & 65535) !== Bin.rLsbf(bin, 2))
    return new Error("LEN isn't matching with NLEN");
  while (LEN-- > 0)
    bin.push(bin.buffer[bin.i++]);
};
/** @param {Bin} bin @param {HuffmanTree} LitLen @param {HuffmanTree} Dist */
Bin.readInflated = function (bin, LitLen, Dist) {
  var n = 0, l, d;
  for (var v = 0; ++v < 0xffffff;) {
    n = Bin.readHuffman(bin, LitLen);
    if (n < 256)
      bin.push(n);
    else if (n > 256) {
      if (n < 265)
        l = n - 254;
      else if (n < 285) {
        var n0 = n - 261 >> 2; if (n0 > 13) console.log(n0);
        l = 4 + (255 >> 6 - n0) + (1 << n0) * (n - 1 & 3);
        l += Bin.rMsbfBits(bin, n0);
      } else if (n === 285)
        l = 258;
      else
        return new Error("without error message");
      d = Bin.readHuffman(bin, Dist);
      if (d < 4)
        d++;
      else {
        var n1 = d - 2 >> 1;
        d = 2 + (65535 >> 15 - n1) + (1 << n1) * (d & 1);
        d += Bin.rMsbfBits(bin, n1);
      }
      if ((n = bin.output.length - d) < 0)
        console.error("negRef:", n = 0);
      while (l-- > 0)
        bin.push(bin.output[n++]);
    } else if (n === 256)
      break;
    else
      return new Error("without error message");
  }
};
/** @param {Bin} bin */
Bin.readDynamicHuffmanCodes = function (bin) {
  var n = 0, bitLen = 0, _bl = 0, repeat = 0, _r = 1,
    HLIT = Bin.rMsbfBits(bin, 5) + 257,
    HDIST = Bin.rMsbfBits(bin, 5) + 1,
    HCLEN = Bin.rMsbfBits(bin, 4) + 4,
    //+codeLengths = [17, 18, 19, 1...
    arr = new Array(21);
  arr[0] = 0;
  while (n < HCLEN)
    arr[[17, 18, 19, 1, 9, 8, 10, 7, 11, 6, 12, 5, 13, 4, 14, 3,
      15, 2, 16][n++]] = Bin.rMsbfBits(bin, 3);
  var result = Bin.createHuffman(arr);
  if (result instanceof Error)
    return result;
  var dynHfmnCLen = result;
  /** @param {number} H */
  function gHuffmanDef(H) {
    arr = [1];
    while (H > 0) {
      if ((n = Bin.readHuffman(bin, dynHfmnCLen)) > 15) {
        if (n > 16)
          _bl = 0;
        _r = (n > 17 ? 11 : 3) + Bin.rMsbfBits(bin, [2, 3, 7][n - 16]);
      } else
        _bl = n;
      if (_bl !== bitLen || _r >= H) {
        arr.push(bitLen, repeat);
        if (_r >= H) {
          arr.push(_bl, H);
          repeat = _r - H;
          return arr;
        }
        repeat = 0;
      }
      bitLen = _bl;
      repeat += _r;
      H -= _r;
      _r = 1;
    }
    return arr;
  }
  var LitLen = Bin.createHuffman(gHuffmanDef(HLIT)),
    Dist = Bin.createHuffman(gHuffmanDef(HDIST));
  if (repeat)
    console.warn("bit lengths don't end with HDIST end");
  if (LitLen instanceof Error)
    return LitLen;
  if (Dist instanceof Error)
    return Dist;
  return {LitLen: LitLen, Dist: Dist};
};
/** legacy code from the my early days of js programming, true spaghetti code
 * (especially createHuffman!) but it works! ...for now. @param {Bin} bin */
Bin.readDEFLATECompression = function (bin) {
  for (var notBFINAL = !0, error; notBFINAL;) {
    notBFINAL = !Bin.rBit(bin);
    switch (Bin.rMsbfBits(bin)) {
      case 0:
        Bin.readUncompressed(bin);
        break;
      case 1:
        var litLen = Bin.huffmanLitLen, dist = Bin.huffmanDist;
        if (!(litLen instanceof Bin.huffmanConstructor))
          litLen = Bin.createHuffman([1, 8, 144, 9, 112, 7, 24, 8, 8]);
        if (litLen instanceof Error)
          return litLen;
        Bin.huffmanLitLen = litLen;
        if (!(dist instanceof Bin.huffmanConstructor))
          dist = Bin.createHuffman([1, 5, 32]);
        if (dist instanceof Error)
          return dist;
        Bin.huffmanDist = dist;
        if (error = Bin.readInflated(bin, litLen, dist))
          return error;
        break;
      case 2:
        var trees = Bin.readDynamicHuffmanCodes(bin);
        if (trees instanceof Error)
          return trees;
        if (error = Bin.readInflated(bin, trees.LitLen, trees.Dist))
          return error;
        break;
      case 3:
        return new Error("invalid BTYPE=3 in compressed data");
        break;
    }
  }
};
/** @param {Bin} bin */
Bin.Gzip = function (bin) {
  this.data = bin;
  /** @type {Error|null} */
  this.error = null;
  /** @type {Error[]} */
  this.warnings = [];
  this.isText = this.hasCrc = this.hasExtra = false;
  this.hasName = this.hasComment = false;
  this.modificationTime = 0;
  this.extraFlags = 0;
  this.operatingSystem = 255;
  /** @type {Bin.Gzip.Subfield[]} */
  this.extraField = [];
  this.originalName = "";
  this.comment = "";
  this.result = bin.output;
  Object.seal(this);
};
/** @param {Bin} bin @param {boolean} [warnings] */
Bin.Gzip.decode = function (bin, warnings) {
  /** @param {Error} warn */
  function warn(warn) {
    warnings && console.warn(warn);
    file.warnings.push(warn);
  }
  if (bin.j) {
    bin.i++;
    bin.j = 0;
  }
  var file = new Bin.Gzip(bin), length = bin.buffer.length;
  if (Bin.rMsbf(bin, 1) !== 31 || Bin.rMsbf(bin, 1) !== 139)
    warn(new Error("Initial sequence (ID1, ID2) must be 0x1f 0x8b"));
  if (Bin.rMsbf(bin, 1) !== 8)
    warn(new Error("Can decode only Compression Method CM = 8"));
  var FTEXT = Bin.rBit(bin),
    FHCRC = Bin.rBit(bin),
    FEXTRA = Bin.rBit(bin),
    FNAME = Bin.rBit(bin),
    FCOMMENT = Bin.rBit(bin);
  if (Bin.rMsbfBits(bin, 3) !== 8)
    warn(new Error("Reserved FLaGs (FLG) bits must be zero"));
  file.modificationTime = Bin.rMsbf(bin, 4);
  file.extraFlags = Bin.rMsbf(bin, 1);
  file.operatingSystem = Bin.rMsbf(bin, 1);
  file.isText = !!FTEXT;
  if (file.hasExtra = !!FEXTRA) {
    for (var i = bin.i, XLEN = Bin.rMsbf(bin, 2); (bin.i - i) < XLEN;) {
      var SI1 = Bin.rMsbf(bin, 1),
        SI2 = Bin.rMsbf(bin, 1),
        LEN = Bin.rMsbf(bin, 2),
        data = bin.buffer.slice(bin.i, Math.min(bin.i + LEN, i + XLEN));
      if (i + LEN < XLEN)
      file.extraField.push(new Bin.Gzip.Subfield(SI1, SI2, data));
    }
    bin.i = i + XLEN;
  }
  if (file.hasName = !!FNAME)
    for (var byte = 0; (byte = Bin.rMsbf(bin, 1)) && bin.i < length;)
      file.originalName += String.fromCharCode(byte);
  if (file.hasComment = !!FCOMMENT)
    for (; (byte = Bin.rMsbf(bin, 1)) && bin.i < length;)
      file.comment += String.fromCharCode(byte);
  if (file.hasCrc = !!FHCRC)
    Bin.rMsbf(bin, 2);
  try {
    Bin.readDEFLATECompression(bin);
    file.result = bin.output;
  } catch (err) {
    file.error = err instanceof Error ? err : new Error("" + err);
  }
  return file;
};
/** @param {number} SI1 @param {number} SI2 @param {Uint8Array} data */
Bin.Gzip.Subfield = function (SI1, SI2, data) {
  this.SI1 = SI1 & 255;
  this.SI2 = SI2 & 255;
  this.subfieldId = String.fromCharCode(this.SI1, this.SI2);
  this.data = data;
  Object.seal(this);
};
/** @param {Bin} bin */
Bin.Utf8 = function (bin) {
  this.data = bin;
  /** @type {Error|null} */
  this.error = null;
  /** @type {Error[]} */
  this.warnings = [];
  this.result = "";
  Object.seal(this);
};
(function () {
  // decoding % escaped strings within URLs
  "?debug&http:=.localhost:8158&debug_feature=none&%F0%9F%A6%86=%F0%9F%85%B1\
%EF%B8%8F".replace(/(?:%[a-fA-F0-9]{2})+/g, function(m) {
    var arr = m.slice(1).split("%").map(function (e) {
      return +("0x" + e);
    });
    console.log(arr);
    return Bin.Utf8.toString(arr);
  });
});
/** @type {Utf8ToString} */
Bin.Utf8.prototype.toString = function (bufferOrArray) {
  if (bufferOrArray instanceof Array)
    bufferOrArray = new Uint8Array(bufferOrArray);
  if (bufferOrArray.buffer instanceof ArrayBuffer)
    return Bin.Utf8.decode(new Bin(bufferOrArray.buffer)).result;
  if ("buffer" in this && this.buffer instanceof ArrayBuffer)
    return Bin.Utf8.decode(new Bin(this.buffer)).result;
  return "[Error:Mostly likely an error. At Bin.Utf8.toString.]";
};
/** @param {Bin} bin */
Bin.Utf8.decode = function (bin) {
  /** i as in intellingent */
  var i = bin.i, j = i + 1, bytes = bin.buffer, u8 = new Bin.Utf8(bin);
  // check BOM ([j] is shortened for joke, otherwise it's too long line):
  if (bytes[i] === 0xEF && bytes[j] === 0xBB && bytes[i + 2] === 0xBF)
    i += 3;
  // lb = lower boundary, ub = upper boundary, cp = code point, more
  var n = 0, lb = 128, ub = 191, cp = 0, more = 0;
  for (; i < bytes.length; u8.result += String.fromCharCode(cp)) {
    if ((cp = bytes[i++]) < 128)
      continue;
    if (cp < 194) {
      cp = 0xFFFD;
      continue;
    }
    if (cp < 224) {
      cp = cp - 192 << 6;
      more = 1;
    } else if (cp < 240) {
      cp === 224 ?
        lb = 160 :
        cp === 239 && (ub = 191);
      cp = cp - 224 << 12;
      more = 2;
    } else if (cp < 245) {
      cp === 240 ?
        lb = 144 :
        cp === 244 && (ub = 143);
      cp = cp - 240 << 18;
      more = 3;
    } else if (cp < 256) {
      cp = 0xFFFD;
      continue;
    } else {
      debugger;
      u8.warnings.push(new Error("debugger HuHh!?"));
    }
    while (more) {
      if (i >= bytes.length) {
        cp = 0xFFFD;
        continue;
      }
      n = bytes[i++];
      n < lb || n > ub ? more = 0 : 0;
      lb = 128;
      ub = 191;
      if (!more) {
        i--;
        more = 0;
        cp = 0xFFFD;
        continue;
      }
      cp = cp + (n - 128 << --more * 6);
    }
    if (0xff000000 & cp) {
      u8.error = new Error("[v.0.2.27]Code point out of Unicode range");
      cp = 0xFFFD;
    } else if (0xffff0000 & cp) {
      cp -= 0x10000;
      u8.result += String.fromCharCode((cp >> 10) + 0xD800);
      cp = (cp & 0x3FF) + 0xDC00;
    }
  }
  return u8;
};
/** (v.0.2.39) simple usage experiment
 * @method @type {(this:{},buffer:Array|Binary|Uint8Array)=>string} */
Bin.Utf8.toString = Bin.Utf8.prototype.toString;
/*** @typedef {typeof Bin.Utf8.toString} Utf8ToString */

/** letter case of block names doesn't matter when loaded by game,
 * Block name definitions require strict letter cases here */
/**
 * @typedef {[x:number,y:number,z:number]} XYZPosition
 * DBV to DR: [-: 0, x: p[0] * 2, y: p[1] * 2]
 * @typedef {[axis:0|1|2,sign:boolean,rot:0|1|2|3]} Rotation
 * DBV to DR: [-: 0, f: f, r: Math.floor(r / 90)]
 * @typedef {keyof typeof Color.ID|""|null} Colors
 * @typedef {{connectionGroup?:number,actionGroups?:number,layer?:number,
 * defaultEnabled?:boolean,nonInteractable?:boolean,controls?:number[],
 * settings?:[unknown,number,number,string],logicInputs:any[]}} MsBlockProps
 * @typedef {{customParameter?:(number|string|[number,number,number,number]
 * )[],nodeIndex?:number[],weldGroup?:number,dr0_3size?:number[]}&
 * MsBlockProps} BlockProps
 * type for block MS and db properties utilised, not @see {BlockProperties}
 * @param {string} name
 * @param {XYZPosition} pos DBV to DR: [-: 0, x: p[0] * 2, y: p[1] * 2]
 * @param {Rotation} rot DBV to DR: [-: 0, f: f, r: Math.floor(r / 90)]
 * @param {{[key:string]:unknown}|0} [prop={color:""}]
 * @param {keyof typeof Color.ID|""|null} [color=""] */
function Block(name, pos, rot, prop, color) {
  this.internalName = name;
  /** DBV: [not-used, x, y] */
  this.position = pos;
  /** DBV: [not-used, flipped, cunterclockwise] */
  this.rotation = rot;
  prop = prop || {};
  prop.color = color !== UDF ?
    color :
    prop.color === null || prop.color ? prop.color : "";
  this.properties =
    /** @type {{[key:string]:unknown,color:Colors}&BlockProps} */
    (prop);
  this.getPhysics = Physics.INIT;
  Object.seal(this);
}
// NOTE that blocks definitions will be version dependant over time
// as of v.0.2.32 ^ ...I don't think it has any acceptable implementation
/** object is frozen @readonly *///@ts-expect-error
Block.NAME = Object.freeze(Data.generateNames("blocks"));
/** object is frozen @readonly *///@ts-expect-error
Block.ID = Object.freeze(Data.generateIDs("blocks"));
/** object is frozen @readonly *///@ts-expect-error
Block.TITLE = Object.freeze(Data.titles);
/** @readonly @type {{[key:number]:number|undefined}} (Mass) */
//@ts-expect-error 799: 1, Inversed Dock?
Block.WEIGHT = Data.generateValues("weight");
/** @readonly (Integrity) *///@ts-expect-error
Block.STRENGTH = Data.generateValues("strength");
/** number = Electricity Units per second
 * and in case of thruster when they are set to 1 000 000 (1M) force,
 * [number,number] = [Electricity Units, amout of seconds per use]
 * second @type {{[key:number]:number|[number,number]|undefined}}
 * @readonly (Electricity) *///@ts-expect-error
Block.ENERGY_USE = Data.generateValues("energy_use");
/** number = contained units @readonly (Electricity) */
//@ts-expect-error
Block.ENERGY_STORE = Data.generateValues("energy_store");
/** number = Liters of Fuel per second,
 * and in case of thruster when they are set to 1 000 000 (1M) force,
 * [number,number] = [Liters of fuel, amout of seconds per use]
 * @type {{[key:number]:number|[number,number]|undefined}} (Fuel)
 * @readonly *///@ts-expect-error
Block.FUEL_USE = Data.generateValues("fuel_use");
/** number = contained liters @readonly (Fuel) */
//@ts-expect-error 754: was 20 before fuel buff
// 755: was 100 before fuel buff
// 375: was 250 before fuel buff
Block.FUEL_STORE = Data.generateValues("fuel_store");
/** number = items per second,
 * [number,number] = [Items, amout of seconds per use] @readonly
 * @type {{[key:number]:number|[number,number]|undefined}} (Cargo) */
//@ts-expect-error
Block.CARGO_USE = Data.generateValues("cargo_use");
/** number = items capacity (Cargo) @readonly *///@ts-expect-error
Block.CARGO_STORE = Data.generateValues("cargo_store");
/** all _USEs and _STOREs in one array @readonly *///@ts-expect-error
Block.RESOURCES = (function () {
  /** @template {"usage"|"storage"} T @param {T} key */
  function addDataProp(db_type, key) {
    for (var p in db_type[key])
      if (OP.call(db_type[key], p)) {
        /** @type {ResourceData[number]} */
        var resource = {type: "" + db_type.type};
        resource[key] = db_type[key][p];
        (data[p] || (data[p] = [])).push(resource);
      }
  }
  var data = Data.generateValues("resources");
  [{type: "energy", usage: Block.ENERGY_USE,
    storage: Block.ENERGY_STORE}, {type: "fuel", usage: Block.FUEL_USE,
    storage: Block.FUEL_STORE}, {type: "cargo", usage: Block.CARGO_USE,
    storage: Block.CARGO_STORE}].forEach(function (db_type) {
      addDataProp(db_type, "usage");
      addDataProp(db_type, "storage");
    });
  return data;
})();
/** positive = buy price of block, -1 = block isn't purchasable
 * @readonly (MarketValue) *///@ts-expect-error
Block.COST = Data.generateValues("cost");
/** @TODO remove the readonlys, they haven't added any kind of value */
Block.OLD = Data.generateValues("old");
/** @readonly *///@ts-expect-error
Block.db1ToDb3 = Object.freeze({
  "T1 Block": "Block", "T1 Wedge": "Wedge", "T2 Wedge": "Wedge",
  "T1 Wedge 1x2": "Wedge 1x2", "Structure Block": "Struct",
  "Simple Thruster": "Small Hydrogen Thruster", "Ion Thruster": "Small Ion" +
  " Thruster", "Momentum Wheel": "Reaction Wheel", "Small Fuel Tank": "Sma" +
  "ll Hydrogen Tank", "Medium Fuel Tank": "Medium Hydrogen Tank",
  // There seems to be older "T2 Battery" name version, T1 is a guess
  "T1 Battery": "Small Battery", "T2 Battery": "Small Battery",
  "Small Crate": "Small Storage Rack", "Medium Crate": "Medium Storage Rack",
  "T1 Drill": "Small Hydraulic Drill", "T1 Gatling Gun": "Rotary Cannon",
  "T1 Blaster": "Plasma Cannon", "T1 Pulse Laser": "Pulse Laser",
  "T2 Block": "Armor Block", "T1 Solar Panel": "Small Solar Panel",
  "T2 Solar Panel": "Small Solar Panel", Seperator: "Separator",
  Connector: "Dock", Explosive: "__placeholder776__",
  "Station Block": "__placeholder846__"
});
/** Deltarealm 0.3+ box3d size of internally nonscalable blocks */
Block.BOX3D = Data.generateValues("box3d");
/** db1 block categories @readonly *///@ts-expect-error
Block.CATEGORY = (function () {
  var categories = "basic 1034 movement 1039 containers 1043 weapon 1049 mini\
ng 1051 containers 1053 gizmo 1061".split(" ");
  for (var i = 0, id = 1024, data = OC(); i < categories.length; i++)
    for (var jMax = +categories[i + 1]; id < jMax; id++)
      if (id in Block.NAME)
        data[id] = categories[i];
      else if (id > Block.NAME.length)
        return data;
  return data;
})();
Block.MANUFACTURER = Data.generateValues("manufacturer");
/** @readonly @type {{[key:number]:string|undefined}} *///@ts-expect-error
Block.DESCRIPTION = (function () {
  var descriptions = "The main control module of your vehicle. If it is dest\
royed, your entire vehicle is disabled. \0Regular building block.\0Reinforce\
d building block.\0Half a block.\0Tall wedge.\0Reinforced wedge.\0Structural\
 piece that can attach diagonally and be placed underneath thrusters.\0Fragi\
le transparent glass block that looks cool and reflects lasers.\0Half a glas\
s block.\0Big block meant for building stations.\0Produces thrust using fuel\
.\0Type of thruster that increases thrust the longer it is simultaneously us\
ed.\0Creates thrust by accelerating ions using electricity. Low output power\
 but high efficiency.\0Type of thruster that generates electricity, using fu\
el.\0Creates torque using electricity, thus turning your drone.\0Contains 20\
L of fuel. Can be refueled by docking at a fuel container.\0Contains 100L of\
 fuel. Can be refueled by docking at a fuel container.\0Contains 20 units of\
 electricity. Can be recharged using solar panels.\0Contains 100 units of el\
ectricity. Can be recharged using solar panels.\0Rams other vehicles, deals \
3x the impact damage upon collision.\0Fires a controlled energy burst dealin\
g splash damage.\0Fires a laser beam dealing instant damage.\0Fires short bu\
rsts of energy in a high firerate dealing splash damage.\0Launches a rocket-\
propelled grenade dealing splash damage.\0Explodes on impact, dealing damage\
 to nearby blocks.\0Drills through asteroids to gather minerals.\0Cuts throu\
gh asteroids with a laser to gather minerals.\0Wooden crate that can store 5\
 items. When destroyed, the cargo is lost.\0Stronger, metal crate that can s\
tore 25 items. When destroyed, the cargo is lost.\0Allows you to dock at oth\
er spacecraft and can transfer fuel & electricity between them. Click to tog\
gle.\0Produces electricity, but are very vulnerable and can break while used\
 at high speeds. Click to toggle.\0Produces more electricity, but are very v\
ulnerable and can break while used at high speeds. Click to toggle.\0A compa\
ct, more durable solar panel.\0Connected blocks can freely hinge arround it \
in 360 degrees.\0Click to detach all connected blocks.\0Click to center your\
 camera on it. Has a max range of 60 meters before losing signal.\0Fires a l\
aser-like beam that will slowly heal blocks it comes in contact with.\nCanno\
t heal destroyed blocks.\0".split("\0"), data = [];
  for (var i = descriptions.length; i-- > 0;)
    data[i + 1024] = descriptions[i];
  return data;
})();
/** @readonly settings for @see {Block.arrayFromObjects} *///@ts-expect-error
Block.creator = {warns: 3, msWarns: 3};
// #mslogics now MS blocks are second time parsed in Block.arrayFromObjects 
// if performance will suffer, Block instances can be handled more loosely
/**
 * @see {Ship.fromObject} @readonly @param {any[]|any} blocks
 * @param {Logic<any>[]&{nc?:any}} [logics] @param {number} [game=0] */
Block.arrayFromObjects = function (blocks, logics, game) {
  var warn = Block.creator.warns,
    bs = blocks instanceof Array ? blocks : [blocks];
  /** nodeIndex (DBV "ni") property of a block is number[] type:
   * = it contains inputs and outputs indexes
   * = their connections are specified in "nc" DBV savefile property
   * = each index specifies whether it's input/output, bool/numerical,
   *   where is display position of node at that index, it is
   *   different for each block type,
   *   all are defined in @see {Logic.VALUE}
@see https://github.com/KaaBEL/.d1r.dbv/blob/1392589299b6/assets/code.js#L112
   * blob/1392589299b68fb61c1a87bc7e4616f6d20af75d/assets/code.js#L112 */
  /** in DBV format inputs and output indexes reference indexes of
   * connections (new DBV "nc") property */
  var rawLogics = logics || [],
    /** maps connections to key:input, value:output map -
     * to be used in @see {extractConnections} */
    ncProperty = function () {
      /** @type {{[key:number]:number|undefined}} [key:input]:output */
      var map = {}, connections = rawLogics.nc;
      if (!(connections && connections.length))
        return UDF;
      for (var i = connections.length; i-- > 0;) {
        // (v.0.1.67) fixed null connections
        if (!(connections[i] instanceof Object))
          continue;
        var item = connections[i], nkey = item.Item1 || item[0];
        var nval = item.Item2 || item[1];
        if (typeof nkey == "number" && typeof nval == "number")
          map[nkey] = nval;
      }
      return map;
    }();
  /** @param {any} customParameter custom parameter property actually */
  function extractLogic(customParameter) {
    var j = 0, props = Block.Properties.VALUE[Block.ID[name]] || [];
    for (var i = props.length; i-- > 0; j += p instanceof Array ?
        p.length :
        1)
      var p = props[i].default;
    return customParameter instanceof Array && customParameter.slice(j);
  }
  /** @param {number[]} indexes */
  function extractConnections(indexes) {
    var logic = Logic.VALUE[Block.ID[name]] || [];
    for (var i = logic.length; i-- > 0;)
      // if node at index is input replace it with reference to output
      if (typeof logic[i].pairs == "number")
        //@ts-expect-error
        indexes[i] = ncProperty[indexes[i]];
    return indexes;
  }
  /**  @type {XYZPosition[]} */
  var logicBlockPositions = [], propertyNames = new RegExp("^(internalName|n\
ame|n|position|pos|p|rotation|rot|r|properties|prop|f|flipped|wg|weld|color|\
s|c|ni|invalidName|getPhysics|logicPosition|logicBlockIndex|i)$");
  for (var i = 0, r = []; i < bs.length; i++) {
    var gamePrefix = Data.prefixes[game || 0] || "", block = bs[i], o = {
      name: block.internalName || block.i || block.name || block.n,
      pos: block.position || block.pos || block.p,
      rot: block.rotation || block.rot || block.r || 0,
      prop: block.properties || block.prop || {},
      flip: block.f || block.flipped,
      weld: block.wg || block.weld,
      lpos: block.logicPosition
    };
    // (v.0.1.64T14) hasOwnProperty check for "for ... in ..." ?
    if (warn) {
      for (var p in block)
        propertyNames.test(p) || warn-- && console.warn("Unknown bloc" +
          "k property: " + JSON.stringify(p) + " at: " + i);
      // v.0.2.43 for (var p in o.prop)
      //   propertyNames.test(p) || warn-- && console.warn("Unknown prop" +
      //     "erties property: " + JSON.stringify(p) + " at: " + i);
    }
    // v.0.2.43 moved code, 
    if (game && "s" in block) {
      o.prop.dr0_3size = block.s;
      delete block.s;
    }
    // (v.0.1.64T14) color is nullable so null as deafault for DBV detected
    // uses later Color.getDefault to set it
    var color = block.color || block.s || o.prop.color;
    o.prop.color = typeof color == "string" ? color : null;
    var name = (typeof o.name == "string" ?
        o.name !== "__unknown__" ?
          gamePrefix + o.name :
          (o.prop.invalidName || "") + "" :
        "") || "__unknown__",
      pos = (o.pos instanceof Array && o.pos.length !== 2 ?
        o.pos :
        []).map(function (e) {
          return Number(e) || 0;
        }).concat([0, 0, 0]),
      /** @type {Rotation} *///@ts-expect-error
      rot = o.rot instanceof Array && o.rot.length === 3 ?
        // (v.0.1.68.K10) support for Deltarealm JSONs
        typeof o.rot[1] == "number" ?
          B64Key.rotateBlock([+o.rot[0], +o.rot[1], +o.rot[2]]) :
          [
            o.rot[0] >= 0 && o.rot[0] < 3 &&
              typeof o.rot[0] == "number" ? o.rot[0] : 0,
            typeof o.rot[1] == "boolean" ? o.rot[1] : !1,
            typeof o.rot[2] == "number" ? o.rot[2] & 3 : 0
          ] :
        [
          0,
          typeof o.flip == "boolean" ? o.flip : !1,
          // (v.0.1.68.1) rotation signed value now rounds to nearest value
          typeof o.rot == "number" ? o.rot / 90 + 4.5 & 3 : 0
        ],
      // should the prop.control stay?
      // (v.0.1.68.1) custom parameter is now present only if defined and
      // using customParameter alias is prioritised over control and custom
      control = block.c || o.prop.customParameter ||
        o.prop.control || o.prop.custom;
    if (Block.ID[name] === UDF) {
      /** @TODO finish game prefixed names to have properties.game = game */
      o.prop.invalidName = name;
      name = "__unknown__";
    }
    if (o.pos instanceof Array && o.pos.length === 2) {
      if (typeof o.prop.color != "string")
        // NOTE that defaulting color requires DBV like position ^
        o.prop.color = Color.getDefault(name);
      if (typeof o.rot != "number" && warn && warn--)
        console.warn("incorrect array position length or wrong rota" +
          "tion? at: Block.arrayFromObjects, blocks: ", bs, " i: ", i);
      var adjX = 0, adjY = 0, size = Block.Size.VALUE[Block.ID[name]];
      pos = [0, o.pos[0] * 2 + adjX, o.pos[1] * 2 + adjY];
    }
    // is keeping custom parameter properties not changed a good idea?
    // block.ni or properties.nodeIndex is used prior to them anyway
    if (control !== UDF)
      o.prop.customParameter = control;
    if (Logic.VALUE[Block.ID[name]]) {
      var indexes = block.ni || o.prop.nodeIndex;
      o.prop.nodeIndex = indexes instanceof Array &&
        indexes.every(function (e) {
          return typeof e == "number" && !isNaN(e);
        }) ?
          /** thanks to extractLogic and extractConnections the
          * nodeIndex property takes temporary form compatible with
          * both old and new DBV format to recreate D1R Ship format
          * = output index references nodeList index the node will
          * end up at, input index references connection to output */
          ncProperty && extractConnections(indexes) :
          extractLogic(o.prop.customParameter);
      Logic.addLogic(name, o.prop, rawLogics, r);
    }
    // v.0.2.38 range of db3 blocks from Ship.checkDBV
    if (Block.ID[name] > 689 && Block.ID[name] < 959)
      // (v.0.1.64T14) was it really impossible to load wgs from JSON?
      o.prop.weldGroup = o.weld || o.prop.weldGroup || 0;
    r[i] = new Block(name, [pos[0], pos[1], pos[2]], rot, o.prop);
    if (o.lpos && o.lpos instanceof Array)
      logicBlockPositions[i] =
        [+o.lpos[0] || 0, +o.lpos[1] || 0, +o.lpos[2] || 0];
    // r[i] = block; (v.0.1.68) was then returning any[] ...Susge
  }
  // optionally for preserving old connections, the correct loading of logic
  // nodes will require to assign references after all blocks are loaded
  Logic.reassemble(r, rawLogics);
  logicBlockPositions.forEach(function (e, i) {
    (r[i] = new LogicBlock(block, i, rawLogics)).logicPosition = e;
  });
  return r;
};
/** @readonly @param {number} n @param {Logic<any>[]} [logics] */
Block.generateArray = function generateArray(n, logics) {
  if (n === -7)
    return "DecoLayer_Half1|5,0|180,-1,1|c16;&DecoLayer_Half1|4,0|180,-1,1|c\
16;&DecoLayer_Half1|3,0|180,-1,1|c16;&DecoLayer_Half1|2,0|180,-1,1|c16;&Reac\
tor0|0,1|90,1,1|1|512,0,0,0|2|0|0|;&Utility_Docking1|2,3|0,-1,1|1|512,512,0,\
0|2|2|5|;&DecoLayer3_Half1|4,2|90,1,1|c13;&DecoLayer_Texure1|3,1|0,-1,1|c1;&\
Decolayer2_Block2|4,2|270,1,1|c1;&Armor_HeavyWedge0|5,1|0,-1,1|1|0|0|0|;&Wea\
pon_Cannon1|6,2|270,1,1|2|64,0,0,0|1|0|0|;&Utility_Rotor|3,2|270,1,1|3|16,32\
,0,0|1|720|90|;&Cargo0|2,1|0,1,1|1|0|0|0|Iron:50;&ControlBlock|3,1|0,1,1|1|3\
2,16,0,0|0|4|0|;&Reactor1|2,2|0,1,1|1|512,0,0,0|0|0|0|;&Armor_HeavyWedge0|1,\
2|0,1,1|1|0|0|0|;&Armor_Heavy|1,1|0,1,1|1|0|0|0|;&Armor_Heavy|4,1|0,1,1|1|0|\
0|0|;&Utility_Wheel1|1,0|0,1,1|1|4,8,0,0|1|10|0|;&DecoLayer_Texure1|1,2|0,-1\
,1|c10;&DecoLayer_Texure6|3,2|0,-1,1|c1;&Decolayer2_Block1|1,2|0,-1,1|c1;&De\
coLayer_Texure7|2,2|0,-1,1|c1;&DecoLayer_Half1|5,1|0,-1,1|c7;&Decolayer2_Wed\
ge0|5,1|0,-1,1|c1;&DecoLayer_Half1|1,0|180,-1,1|c16;&Decolayer3_Wedge0|1,2|0\
,1,1|c1;&DecoLayer_Texure7|4,1|0,1,1|c1;&DecoLayer_Texure7|1,1|0,-1,1|c1;&Ut\
ility_Wheel1|2,0|0,1,1|1|4,8,0,0|1|10|0|;&Utility_Wheel1|3,0|0,1,1|1|4,8,0,0\
|1|10|0|;&Utility_Wheel1|4,0|0,1,1|1|4,8,0,0|1|10|0|;&Utility_Wheel1|5,0|0,1\
,1|1|4,8,0,0|1|10|0|;".split("&").map(function (e) {
      var part = e.split("|"), rot = part[2].split(","), prop = {};
      if (/Deco[Ll]ayer\d?_/.test(e)) {
        prop.invalidName = part[0];
        part[0] = "__unknown__";
      }
      /** @type {Rotation} */
      var r = [0, +rot[1] < 0, 0], pos = part[1].split(",");
      r[2] =
        /** @type {0|1|2|3} */
        (+rot[0] / 90 + 4.5 & 3);
      return new Block(part[0], [0, +pos[0], +pos[1]], r);
    });
  else if (n !== -69)
    throw new Error("Not implemented. (only arg0: n = -69 works)");
  var i = 12, idx = 0, SH = "Small Hydrogen ";
  /** @type {Block[]} */
  var blocks = [];
  function updt(j) {
    return idx = (j % 3 !== 1 ?
      [739, 754, 757, 692] :
      [-1, 691, 690, 746]
    )[j / 3 | 0];
  }
  for (updt(i - 1); i-- > 0; updt(i - 1)) {
    blocks.push(new Block((i % 3 !== 1 ?
        [SH + "Thruster", SH + "Tank", "Small Battery", "Wedge"] :
        ["", "Block", "Core", "Reaction Wheel"])[i / 3 | 0],
      [0, i * 2 % 6 - 2, (i / 3 | 0) * 2 - 4],
      [0, !1, i === 9 ? 1 : 0],
      Block.Properties.addProperty(idx, Logic.addLogic(idx, {
        color: i > 5 ?
          i & 1 ? "White" : "Light Gray" :
          i % 3 !== 1 ? i < 3 ? "Yellow" : "Fuel" : "White"
      // to be able to display logic nodes or work with them properly
      // they must be bound to the Ship, else they're not necessary
      }, logics || [], blocks))));
  }
  blocks[10] = blocks[11];
  blocks.length--;
  return blocks;
};
/** for 2D blocks @readonly @param {number} id */
Block.isFlippable = function (id) {
  return id < 697 ? id > 691 && id < 695 : id > 1279 ||
    id < 700 || id === 703 || id === 702;
};
/** @typedef {0|1|2|3|number} RA Rotation Axis */
// not tested or debugged at all
/** manipulates inputed Rotation array, do not assign returned array
 * for further use if possible @readonly
 * @param {Rotation} rot @param {RA} x @param {RA} y @param {RA} z */
Block.rotate = function (rot, x, y, z) {
  /** @type {0|1|2} face of axis x, y, z */
  var face = rot[0],
    /** other side/face on the opposite side */
    side = rot[1],
    /** rotation of specified face (counterclockwise) */
    turn = rot[2];
  /** axis rotations are later applied with the same methd */
  var axis = [x, y, z].map(function (e) {
    if (e >= 0 && e < 4)
      return e | 0;
    return Math.round(e / 90) % 4 + 4 & 3;
  });
  /** @type {0|1|2} */
  for (var axisIndex = 0; axisIndex < 3; axisIndex++) {
    var steps = axis[axisIndex];
    if (axisIndex === 1) {
      turn =
        /** @type {0|1|2|3} */
        (turn + steps & 3);
      continue;
    }
    var n =
      /** @type {0|2} */
      (((turn << 1) ^ axisIndex ^ 2) & 2);
    if (steps & 1)
      face = n === face ? 1 : n;
    side = (side ?
      (turn >> 1) | 2 :
      (3 - axisIndex + turn & 3) >> 1) + steps > 1;
    if (axisIndex === ((face & 1) << 1)) {
      turn =
        /** @type {0|1|2|3} */
        (turn + n & 3);
    } else
      // if ('I have no idea') // newer ts doesn't like this I guess
      throw new Error("Not implemented.");
  }
  return [rot[0] = face, rot[1] = side, rot[2] = turn];
};
/** instance is frozen
 * @readonly
 * @param {number} x @param {number} y @param {number} w @param {number} h
 * @param {number} resolution @param {number} l @param {number} t */
Block.Size = function Size(x, y, w, h, resolution, l, t) {
  /** @readonly */
  this.l = l | 0;
  /** @readonly */
  this.t = t | 0;
  /** @readonly */
  this.x = x | 0;
  /** @readonly */
  this.y = y | 0;
  /** @readonly */
  this.w = w | 0;
  /** @readonly */
  this.h = h | 0;
  /** stands for resolution @readonly */
  this.res = resolution | 0;
  Object.freeze(this);
};
Block.Size.width = 4;
Block.Size.height = 48;
Block.Size.prototype.toString = function () {
  return JSON.stringify(this);
};
/**
 * @typedef {number} ShortDef PreciseDef may be implemented
 * @typedef {[number|string]|[number|string,number,number]} SizeDef
 * @typedef {{[key:number]:SizeDef|ShortDef|undefined}} SizesArg
 * @type {(arg:SizesArg)=>{[key:number]:Block.Size|undefined}} */
Block.Size.generate = function (arg) {
  /** @param {SizesArg[number]} v @param {number} res */
  function parseArg(v, res) {
    var rowSize = (Size.width * 32) / res | 0;
    if (!v && v !== 0)
      return;
    if (v === -1)
      throw new Error("Uninitialised bitmap.");
    if (typeof v == "number")
      v = [v];
    if (typeof v[0] == "number")
      var x = v[0] % rowSize * res,
        y = (v[0] / rowSize | 0) * res;
    else {
      x = (+(v[0] + " ").split(/[^\d.\-Ee]+/g)[0] / res | 0) * res;
      y = (+(v[0] + " ").split(/[^\d.\-Ee]+/g)[1] / res | 0) * res;
      v[0] = (x / res | 0) + (y / res | 0) * rowSize;
    }
    if (((v[1] || 1) < 0 || (v[2] || 1) < 0) && v[0] !== -1)
      throw new Error("Neither width nor height can be negative.");
    var w = (v[1] || 1), h = (v[2] || 1);
    r[l] = l > 1279 ?
      new Size(x, y, w * res, h * res, res, w * 2 - 2, h * 2 - 2) :
      new Size(x, y, w * res, h * res, res, 0, 0);
    if (nw !== arg) {
      var offsetY = v[0] / rowSize << 0;
      console.log(v[0] % rowSize, offsetY, Block.NAME[l], v, r[l]);
      //Data.blocks[Block.NAME[l]].bitmap = v;
      nw instanceof Array && nw.push(v);
    }
  }
  var Size = Block.Size;
  /** resulting sizes and blocks atlas data
   * @type {{[key:number]:Block.Size|undefined}} */
  // by replacing nw = arg with nw = {} it will log sizes and do 'reflow'
  var r = {690: new Size(0, 0, 2, 2, 32, 0, 0)}, l = 0, nw = arg;
  arg[l = 511] && (arg[511] = void parseArg(arg[511], 13));
  for (var p in arg)
    Block.NAME[l = +p] && parseArg(arg[l], l > 1279 ? 13 : 32);
  for (var id = 1024; id < 1061; id++)
    if (!(id in r) && r[511])
      r[id] = new Size(r[511].x, r[511].y, r[511].w, r[511].h, 13, 0, 0);
  nw instanceof Array &&
    console.log(JSON.stringify(nw).replace(/,/g, ", "));
  return r;
};
// #riptesting blocks were still not tested properly all at once
Block.Size.VALUE = Block.Size.generate(Data.generateValues("bitmap"));
/** creates previously Block.Selected instance
 * may require inversing pos[1] @param {ShipBlock|null} block
 * @param {number} [index=-1] @param {XYZPosition} [position] */
Block.Size.highlightBlock = function (block, index, position) {
  if (!block)
    return new Block.Size.Highlight(null, index || 0, position ?
      position[1] : 0, position ? position[2] : 0, 0, 0, [0, 0, 0]);
  var id = Block.ID[block.internalName],
    size = Block.Size.VALUE[id] || {w: 1, h: 1, l: 0, t: 0, res: 1};
  // calculations from expensiveRenderer
  var ow = size.w / size.res * 2, oh = size.h / size.res * 2;
  var pos = position || block.position;
  var x = -pos[1], y = pos[2], rot = 10 - block.rotation[2] & 3;
  var w = rot & 1 ? oh : ow, h = rot & 1 ? ow : oh;
  if (size.res === 13) {
    rot & 1 ? y -= size.l / 2 : y -= size.t / 2;
    w /= 2;
    h /= 2;
  } else {
    x -= rot === (block.rotation[1] ? 0 : 2) ?
      (ow - 2) :
      rot === 3 ? (oh - 2) : 0;
    y -= rot === (block.rotation[1] ? 1 : 3) ?
      (ow - 2) :
      rot === 0 ? (oh - 2) : 0;
  }
  var i = typeof index === "number" ? index : -1;
  return new Block.Size.Highlight(block, i, x, y, w, h, pos);
};
/**
 * @param {ShipBlock|null} block @param {number} i @param {number} x
 * @param {number} y @param {number} w @param {number} h
 * @param {XYZPosition} position */
Block.Size.Highlight = function (block, i, x, y, w, h, position) {
  if (!(block instanceof Block))
    block = new Block("__NULL__", [0, 0, 0], [0, !1, 0]);
  this.x = x;
  this.y = y;
  this.w = w;
  this.h = h;
  this.block = block;
  this.index = i;
  this.positionX = position[1];
  this.positionY = position[2];
  this.color = "#ffffff";
  Object.seal(this);
};
Block.Size.Highlight.prototype.toString = function () {
  return [this.x, this.y, this.w, this.h] + "ID: " +
    [Block.ID[this.block.internalName], "i: " + this.index] +
    ["pos: " + this.positionX, this.positionY, this.color];
};
/** instance is frozen
 * @readonly @template {"BLOCK"|"PYRAMID"|"WEDGE"} T @param {T} type */
Block.Mirror = function Mirror(type) {
  /** @readonly */
  this.type = type;
  /** @readonly */
  this.dictionary =
    /** @type {T extends "BLOCK"?undefined:Rotation[]} */
    (Block.Mirror[type] ||
      console.warn("Dictionary for \"BLOCK\" type is undefined!"));
  Object.freeze(this);
};
/** @param {string} data */
Block.Mirror.generateRotations = function (data, AT) {
  var array = JSON.parse("[" + data + "]"), mirrors = [];
  AT = ". At " + AT + " Mirror definitions.";
  if (array instanceof Array)
    for (var i = 24; i-- > 0;)
      if (i in array) {
        var num = array[i];
        mirrors[i] =
          /** @type {Rotation} */
          ([num >> 3, (num & 4) > 0, num & 3]);
      } else
        throw new Error("Mirrors data is missing index: " + i + AT);
  else
    throw new Error("Mirrors data is not instanceof Array" + AT);
  return mirrors;
};
Block.Mirror.BLOCK = null;
Block.Mirror.PYRAMID = Block.Mirror.generateRotations("8,11,10,9,12,15,14,13\
,0,3,2,1,4,7,6,5,17,16,19,18,23,22,21,20", "PYRAMID");
Block.Mirror.WEDGE = Block.Mirror.generateRotations("6,5,4,7,2,1,0,3,8,11,10\
,9,12,15,14,13,16,19,18,17,20,23,22,21", "WEDGE");
/** @param {(number|"P"|"W"|"PYRAMID"|"WEDGE")[]} arg */
Block.Mirror.generate = function (arg) {
  /** @type {{[key:number]:Block.Mirror<"PYRAMID"|"WEDGE">|undefined}} */
  var mirrors = {}, value = arg[0];
  for (var i = 0, index = 0; i < arg.length; i++)
    typeof (value = arg[i]) == "number" ?
      index = value :
      mirrors[index++] =
        new Block.Mirror(value[0] === "P" ? "PYRAMID" : "WEDGE");
  return mirrors;
};
Block.Mirror.VALUE = Block.Mirror.generate(["W", "W", "P", "P",
  "P", "P", "P", "P", "W", "W", 33, "W", "P", "P", "W", "W", "W",
  /** FLAT */ "P", "W", "P", "P", /** FLAT */ "P", "W", "W", "W",
  "W", "W", "W", "W", "W"]);

/** JSDoc syntax for ts Conditional Type example:
 * @template {readonly any[]|any[]} A @typedef {{[K in keyof A as
 * K extends keyof any[] ?never : K]:A[K]}} ArrayElements
 */
/** 
 * @typedef {BlockPropertiesConstructor[K] extends
 * abstract new(args:infer P)=>any?P:never} PorpParameter
 * @template {keyof BlockPropertiesConstructor} K */
/** part of rguments typedefs for Properties Items generator
 * @typedef {PorpParameter<"Slider">|PorpParameter<"Dropdown">|PorpParameter<
 * "IntegerSlider">|PorpParameter<"NumberInputs">|PorpParameter<"TextInputs">
 * |PorpParameter<"WeldGroups">|PorpParameter<"CheckBox">|
 * PorpParameter<"MsInput">} PropsArg
 * @typedef {typeof Block.Properties} BlockPropertiesConstructor
 * @typedef {BlockPropertiesConstructor["instances"]} BlockProperties
 * do not confuse with BlockProps, @see {BlockProps}
 * @typedef {BlockProperties[keyof BlockProperties]} Prop */
/** @namespace @typedef {never} Block.Properties @returns {never} */
Block.Properties = function () {
  throw new TypeError("Illegal constructor");
};
// the temporary success of this madness was themed with Kim Wilde-Cambodia
/** @param {[0,string,number,number,number]} args */
Block.Properties.Slider = function Slider(args) {
  this.name = args[1];
  this.min = args[2];
  this.max = args[3];
  /** @type {[number]} */
  this.default = [args[4]];
  Object.seal(this);
};
/** @type {"Slider"} */
Block.Properties.Slider.prototype.type = "Slider";
Block.Properties.Slider.prototype.id = 0;
/**
 * @param {[1,string,number,number,number]|
 * [1,string,number,number,number,string]} args
 */
Block.Properties.IntegerSlider = function IntegerSlider(args) {
  this.name = args[1];
  this.min = args[2];
  this.max = args[3];
  /** @type {[number]} integer! */
  this.default = [args[4]];
  this.key = args[5] || "";
  Object.seal(this);
};
/** @type {"Integer Slider"} */
Block.Properties.IntegerSlider.prototype.type = "Integer Slider";
Block.Properties.IntegerSlider.prototype.id = 1;
/** @param {[2,string,string[],number]} args */
Block.Properties.Dropdown = function Dropdown(args) {
  this.name = args[1];
  this.options = args[2];
  /** @type {[number]} integer */
  this.default = [0];
  Object.seal(this);
};
/** @type {"Dropdown"} */
Block.Properties.Dropdown.prototype.type = "Dropdown";
Block.Properties.Dropdown.prototype.id = 2;
/** @param {[3,string,number[]]} args */
Block.Properties.NumberInputs = function NumberInputs(args) {
  this.name = args[1];
  /** @type {number[]} */
  this.default = args[2];
  Object.seal(this);
};
/** @type {"Number Inputs"} */
Block.Properties.NumberInputs.prototype.type = "Number Inputs";
Block.Properties.NumberInputs.prototype.id = 3;
/** @param {[4,string,string[]]} args */
Block.Properties.TextInputs = function TextInputs(args) {
  this.name = args[1];
  /** @type {string[]} */
  this.default = args[2];
  Object.seal(this);
};
/** @type {"Text Inputs"} */
Block.Properties.TextInputs.prototype.type = "Text Inputs";
Block.Properties.TextInputs.prototype.id = 4;
/** @param {[5,number|[number,number,number,number]]} args */
Block.Properties.WeldGroups = function WeldGroups(args) {
  /** not exactly sure what's this for */
  this.idx = 0;
  /** @deprecated - unused, but kept for convenience */
  this.name = "";
  /** Hinge/Piston use additnional digit
   * Separator must have array of four >:o */
  this.default = [args[1]];
  Object.seal(this);
};
/** @type {"WeldGroups"} */
Block.Properties.WeldGroups.prototype.type = "WeldGroups";
Block.Properties.WeldGroups.prototype.id = 5;
/** @param {[7,string,boolean]} args */
Block.Properties.CheckBox = function CheckBox(args) {
  this.name = args[1];
  this.default = args[2];
  Object.seal(this);
};
/** @type {"Check Box"} */
Block.Properties.CheckBox.prototype.type = "Check Box";
Block.Properties.CheckBox.prototype.id = 7;
/** @param {[8,string,number,string]} args */
Block.Properties.MsInput = function MsInput(args) {
  this.name = args[1];
  this.default = args[2];
  this.key = args[3];
  Object.seal(this);
};
/** @type {"MS Input"} */
Block.Properties.MsInput.prototype.type = "MS Input";
Block.Properties.MsInput.prototype.id = 8;

Block.Properties.itemKeys =
  /** @type {const} */
  (["Slider", "IntegerSlider", "Dropdown", "NumberInputs", "TextInputs",
    "WeldGroups", UDF, "CheckBox", "MsInput"]);
Block.Properties.instances = {
  0: new Block.Properties.Slider([0, "", 0, 0, 0]),
  1: new Block.Properties.IntegerSlider([1, "", 0, 0, 0]),
  2: new Block.Properties.Dropdown([2, "", [""], 0]),
  3: new Block.Properties.NumberInputs([3, "", [0]]),
  4: new Block.Properties.TextInputs([4, "", [""]]),
  5: new Block.Properties.WeldGroups([5, [0, 0, 0, 0]]),
  7: new Block.Properties.CheckBox([7, "", !1]),
  8: new Block.Properties.MsInput([8, "", 0, ""])
};
Block.Properties.items = (function () {
  var source = Block.Properties.instances, items =
    /**
     * @type {{[K in keyof BlockProperties]:
     * new(args:PropsArg)=>BlockProperties[K]}}
     */
    ({});
  for (var p in source)
    items[p] = Object.getPrototypeOf(source[p]).constructor;
  return items;
})();

/** @template {{[key:number]:[PropsArg]|PropsArg[]}} T @param {T} argArr */
Block.Properties.generate = function (argArr) {
  var result =
    /**
     * @type {{[key:number]:Prop[]|undefined}&{[E in keyof T]:
     * {[P in keyof T[E]as P extends keyof any[]?never:P]:BlockProperties[
     * T[E][P] extends{0:keyof BlockProperties}?T[E][P][0]:never]}}}
     * @TODO create example of building the type gradually for education */
    ({});
  for (var p in argArr) {
    /** @type {(PropsArg|Prop)[]} the same as @see {args} */
    var entry = result["" + p] = argArr[p];
    for (var i = 0, args = argArr[p]; i < entry.length; i++) {
      entry[i] = new Block.Properties.items[argArr[p][i][0]](args[i]);
    }
  }
  return result;
};
Block.Properties.VALUE = Block.Properties.generate({
  // + old logical input node (dbve doesn't internally use this aspect)
  738: [[1, "Force", 375, 1125, 1125]],
  // + old logical input node
  739: [[1, "Force", 1500, 4500, 4500]],
  // + old logical input node
  740: [[1, "Force", 6000, 18000, 18000]],
  // + old logical input node
  741: [[1, "Force", 18000, 54000, 54000]],
  // + old logical input node
  742: [[1, "Force", 375, 1125, 1125]],
  // + old logical input node
  743: [[1, "Force", 1500, 4500, 4500]],
  // + old logical input node
  744: [[1, "Force", 3000, 9000, 9000]],
  // + old logical input node
  745: [[1, "Force", 9000, 27000, 27000]],
  746: [[1, "Torque", 2500, 7500, 7500]],
  // 770, 771, 772, 773, 774, 775: old logical input node
  790: [[1, "Gear Ratio", 0.2, 3, 1], [2, "Spawn Rotation",
    ["Left", "Middle", "Right"], 1], [5, 0]],
  791: [[5, [0, 0, 0, 0]]],
  792: [[0, "Gear Ratio", 0.2, 3, 1], [5, 0]],
  // custom parameter (DBV block's "c") property contains option string
  // instead of number reference to option index (DBVE has that shit too)
  // (which's in Block.Properties<"Dropdown"> item.default[0])
  // + old logical output node
  803: [[2, "Controls", ["Up", "Down", "Left", "Right", "Turn Left",
    "Turn Right", "Action 1", "Action 2"], 0]],
  // 804, 805, 806, 807, 808, 809, 810: old logical output and input node(s)
  812: [[0, "Duraion in seconds", 0.1, 5, 1]],
  813: [[3, "Number", [0]]],
  814: [[2, "Mode", ["Absolute", "Directional", "Angular", "G-force"],
    0]],
  819: [[3, "Range", [0, 1]]],
  821: [[3, "Range", [0, 1]]],
  823: [[4, "Function", [""]]],
  825: [[3, "Range", [-1, 1]]],
  826: [[3, "Range", [-1, 1]]],
  827: [[1, "Decimals amount", 1, 4, 2]],
  1281: [[7, "Disable interaction", !1], [1, "Gyroscope Torque",
    0, 4, 4, "torque"], [8, "Rotate 1", 32, "gyro1"],
    [8, "Rotate 2", 16, "gyro2"], [1, "Priority", -100000, 100000, 1],
    [8, "Set as controlled", 0, "control"]],
  //    2 FuelTank0 	"Tiny hydrogen tank"
  1282: [[7, "Disable interaction", !1]],
  // first fuel engine (mk1)
  1283: [[7, "Default enabled", !0], [7, "Disable interaction", !1],
    [1, "Thrust", 0, 64, 64], [8, "Control 1", 256, "engine"]],
  // not visible in min form (first photon engine bald grey)
  1284: [[7, "Default enabled", !0], [7, "Disable interaction", !1],
    [1, "Thrust", 0, 2, 2], [8, "Control 1", 256, "engine"]],
  // Neutron engine
  1285: [[7, "Default enabled", !0], [7, "Disable interaction", !1],
    [1, "Thrust", 0, 9, 9], [8, "Control 1", 256, "engine"]],
  // Ion engine
  1286: [[7, "Default enabled", !0], [7, "Disable interaction", !1],
    [1, "Thrust", 0, 6, 6], [8, "Control 1", 256, "engine"]],
  // Chemical fuel engine MK2
  1287: [[7, "Default enabled", !0], [7, "Disable interaction", !1],
    [1, "Thrust", 50, 116, 116], [8, "Control 1", 256, "engine"]],
  // Plasma engine
  1288: [[7, "Default enabled", !0], [7, "Disable interaction", !1],
    [1, "Thrust", 0, 80, 80], [8, "Control 1", 256, "engine"]],
  1289: [[1, "Gyroscope Torque", 0, 20, 20, "torque"],
    [8, "Rotate 1", 32, "gyro1"], [8, "Rotate 2", 16, "gyro2"]],
  // Probe core
  1290: [[7, "Disable interaction", !1],
    [1, "Rotation Torque", 0, 2, 2, "torque"]],
  // Photon reactor 1291:none
  // Medium hydrogen tank
  1292: [],
  // Titanium armor
  1293: [],
  // Exotic matter reactor
  1294: [],
  // Small solar panel
  1295: [],
  // Tiny battery
  1296: [],
  // Medium battery
  1297: [],
  // Bomb
  1299: [],
  // Camera
  1300: [],
  // Isotope-Z reactor
  1301: [],
  // Small battery 1302:none
  //   24 Engine_Fuel3 	"Nuclear engine"
  1304: [[7, "Default enabled", !0], [7, "Disable interaction", !1]
//...
    ],
  //   25 Engine_Power4 	"Deuterium engine"
  1305: [[7, "Default enabled", !0], [7, "Disable interaction", !1]
//...
    ],
  //   31 Shield1 	"Basic force shield"
  1311: [[7, "Default enabled", !0], [7, "Disable interaction", !1]
//...
    ],
  //   34 Utility_Decoupler 	"Decoupler"
  1314: [[7, "Default enabled", !0], [7, "Disable interaction", !1]
//...
    ],
  //   35 Weapon_Laser1 	"Basic laser"
  1315: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //   36 Utility_Docking1 	"Docking unit"
  1316: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //   37 Weapon_bomb2 	"Deuterium bomb"
  1317: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //   42 FuelTank1 	"Small hydrogen tank"
  1322: [[7, "Disable interaction", !1]],
  //   54 Utility_Docking2 	"Fuel docking unit"
  1334: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //   55 Weapon_Machinegun1 	"Machinegun"
  1335: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //   56 Weapon_Laser2 	"Heavy laser"
  1336: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //   58 Weapon_DMG1 	"Repulsion cannon"
  1338: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //   60 Weapon_Laser3 	"Heavy laser"
  1340: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //   61 Engine_Solid1 	"Solid fuel booster"
  1341: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //   62 Utility_GPMP 	"Gravity generator"
  1342: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //   64 Weapon_Rocket1 	"Missile launcher"
  1344: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //   65 Utility_Wheel1 	"Small wheel"
  1345: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  114 Beacon 	"Beacon"
  1394: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  115 Scope 	"Scope"
  1395: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  146 FuelTank4 	"Large hydrogen tank"
  1426: [[7, "Disable interaction", !1]],
  //  147 FuelTank3 	"Huge hydrogen tank"
  1427: [[7, "Disable interaction", !1]],
  //  148 DeutTank0 	"Tiny deuterium tank"
  1428: [[7, "Disable interaction", !1]],
  //  149 DeutTank1 	"Small deuterium tank"
  1429: [[7, "Disable interaction", !1]],
  //  150 DeutTank2 	"Medium deuterium tank"
  1430: [[7, "Disable interaction", !1]],
  //  151 DeutTank4 	"Large deuterium tank"
  1431: [[7, "Disable interaction", !1]],
  //  152 DeutTank3 	"Huge deuterium tank"
  1432: [[7, "Disable interaction", !1]],
  //  153 ExotTank0 	"Tiny exotic matter tank"
  1433: [[7, "Disable interaction", !1]],
  //  154 ExotTank1 	"Small exotic matter tank"
  1434: [[7, "Disable interaction", !1]],
  //  155 ExotTank2 	"Medium exotic matter tank"
  1435: [[7, "Disable interaction", !1]],
  //  156 ExotTank4 	"Large exotic matter tank"
  1436: [[7, "Disable interaction", !1]],
  //  157 ExotTank3 	"Huge exotic matter tank"
  1437: [[7, "Disable interaction", !1]],
  //  158 GlowTank0 	"Small GLOW tank"
  1438: [[7, "Disable interaction", !1]],
  //  159 GlowTank2 	"Medium GLOW tank"
  1439: [[7, "Disable interaction", !1]],
  //  160 GlowTank4 	"Large GLOW tank"
  1440: [[7, "Disable interaction", !1]],
  //  178 Engine_Fuel4 	"Chemical fuel engine MK3"
  1458: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  179 Engine_Exot1 	"Exotic matter engine"
  1459: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  180 Engine_Big1 	"Deuterium engine MK2"
  1460: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  181 Engine_Big2 	"Fusion engine"
  1461: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  182 Engine_Big3 	"Unstable matter engine"
  1462: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  210 SolarPanel1 	"Medium solar panel"
  1490: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  211 SolarPanel2 	"Large solar panel"
  1491: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  212 Reactor2 	"Hydrogen generator"
  1492: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  213 Reactor8 	"Deuterium reactor"
  1493: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  214 Reactor6 	"Fusion reactor"
  1494: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  215 Reactor7 	"Unstable matter reactor"
  1495: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  258 Shield2 	"Strong force shield"
  1538: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  259 Shield3 	"Large force shield"
  1539: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  274 Weapon_Machinegun2 	"Autocannon"
  1554: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  275 Weapon_Cannon1 	"Cannon"
  1555: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  276 Weapon_Cannon2 	"Heavy cannon"
  1556: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  277 Weapon_PlasmaCannon1 	"Plasma gun"
  1557: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  278 Weapon_PlasmaCannon2 	"Heavy plasma gun"
  1558: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  279 Weapon_NeutCannon1 	"Neutron blaster"
  1559: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  280 Weapon_Rocket2 	"Nuclear missile launcher"
  1560: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  281 Weapon_Railgun1 	"Railgun"
  1561: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  307 Utility_Piston 	"Piston"
  1587: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  308 Utility_Rotor 	"Rotor"
  1588: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  309 Utility_Pump 	"Resource pump"
  1589: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  310 Utility_SolidPump 	"Solid resource transporter"
  1590: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  311 Utility_VOID 	"Resource vacuum"
  1591: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  312 Utility_Decelerator 	"Decelerator"
  1592: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  313 Utility_MobileSpawn 	"Mobile spawnpoint"
  1593: [[7, "Disable interaction", !1]],
  //  314 Utility_Wheel2 	"Big wheel"
  1594: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  315 Utility_PipeDecoupler 	"Pipe decoupler"
  1595: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  316 Utility_PipePiston 	"Pipe piston"
  1596: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  317 Utility_PipeRotor 	"Pipe rotor"
  1597: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  318 Utility_DirectionalDecelerator 	"Directional decelerator"
  1598: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  319 Utility_Sign 	"Sign"
  1599: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  320 Utility_TogglableCollider 	"Togglable collider"
  1600: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  321 Drill0 	"Anchor"
  1601: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  338 Drill1 	"Small drill"
  1618: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  339 Drill2 	"Medium drill"
  1619: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  340 Drill3 	"Large drill"
  1620: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  341 Excavator1 	"Small excavator"
  1621: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  342 Excavator2 	"Medium excavator"
  1622: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  343 ExotCollector1 	"Exotic matter collector"
  1623: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  344 Cargo0 	"Small container"
  1624: [[7, "Disable interaction", !1]],
  //  345 Cargo1 	"Medium container"
  1625: [[7, "Disable interaction", !1]],
  //  346 Cargo2 	"Large container"
  1626: [[7, "Disable interaction", !1]],
  //  347 Converter_Electrolyzer1 	"Small electrolyzer"
  1627: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  348 Converter_Electrolyzer2 	"Medium electrolyzer"
  1628: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  349 Converter_Electrolyzer3 	"Large electrolyzer"
  1629: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  350 Converter_Deut1 	"Small deuterium mixer"
  1630: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  351 Converter_Deut2 	"Medium deuterium mixer"
  1631: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  352 Converter_Deut3 	"Large deuterium mixer"
  1632: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  353 Converter_Exot1 	"Small exotic matter smelter"
  1633: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  354 Converter_Exot2 	"Large exotic matter smelter"
  1634: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  355 Converter_Smelter1 	"Small smelter"
  1635: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  356 Converter_Smelter2 	"Medium smelter"
  1636: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  357 Converter_Smelter3 	"Large smelter"
  1637: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  358 Grinder 	"Grinder"
  1638: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  375 Logic_Screen 	"Screen"
  1655: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  376 Logic_Timer 	"Timer"
  1656: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  377 Logic_Switch 	"Switch"
  1657: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  378 Logic_Randomizer 	"Randomizer"
  1658: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  382 Logic_LaserEmitter 	"Beam emitter"
  1662: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  472 Cheat_Source 	"Resource source"
  1752: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  473 Cheat_Laser 	"Cheat laser"
  1753: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  474 Cheat_Engine 	"Cheat engine"
  1754: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  476 Cheat_GPMP 	"Cheat gravity generator"
  1756: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  477 Cheat_Decelerator 	"Cheat decelerator"
  1757: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  478 Cheat_ImmobilityBlock 	"Cheat immobility block"
  1758: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  479 Cheat_IndestructibilityBlock 	"Cheat indestructibility block"
  1759: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  481 Cheat_Shield 	"Cheat force shield"
  1761: [[7, "Default enabled", !0], [7, "Disable interaction", !1]],
  //  483 Cheat_Structure 	"Cheat structure"
  1763: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  484 Armor_Cheat1 	"Indestructible armor"
  1764: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  485 Armor_CheatWedge0 	"1*1 Indestructible wedge"
  1765: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  486 Armor_CheatWedge1 	"1*2 Indestructible wedge"
  1766: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  487 Armor_CheatWedge2 	"1*3 Indestructible wedge"
  1767: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  488 Armor_CheatWedge3 	"1*4 Indestructible wedge"
  1768: [[7, "Default enabled", !1], [7, "Disable interaction", !1]],
  //  489 Armor_CheatWedge4 	"1*5 Indestructible wedge"
  1769: [[7, "Default enabled", !1], [7, "Disable interaction", !1]]
});
/** @deprecated obsolete since BlockProperties VALUE definition is shorter */
Block.PROP = Block.Properties.VALUE;
/** @param {string|number} name @param {safe} property */
Block.Properties.addProperty = function (name, property) {
  var propsDef = Block.Properties.VALUE[
      typeof name == "number" ? name : Block.ID[name]] || [],
    /** @type {any[]} works in Block.ts as well */
    custom = property.customParameter = [];
  for (var i = 0, l = propsDef.length, n = 0, p; i < l;)
    if (p = propsDef[i++])
      for (var j = 0, l = p.default["length"] || 0; j < l;)
        custom[n++] = p.name === "Controls" &&
          p instanceof Block.Properties.Dropdown ?
            p.options[p.default[j++]] :
            p.default[j++];
  return property;
};
/** returns <default input optoins>.concat([custom input options])
 * @param {ShipProperties|null} prop */
Block.Properties.getInputOptions = function (prop) {
  var arrMaybe = (prop || {}).customInputs;
  return Block.Properties.VALUE[803][0].options.concat(
    (arrMaybe instanceof Array ?
      arrMaybe :
      []).map(String)
  );
};
/** visualising for collisions data (Block.Box2d.VALUE) */
var test_collbxs = false,
  // @type {typeof F|((rend?:any)=>true|undefined)} not work in ts v.5.9.2
  /** @type {(rend?:any)=>boolean|void} */
  test_debugbox2collisions = F;
/** @typedef {{x:number,y:number}|[number,number]} PathArg */
/** @typedef {Block.Box2d[]&{range:number}} Box2dPath */
/**
 * @typedef {readonly[Box2dPath,Box2dPath,Box2dPath,Box2dPath,
 * Box2dPath,Box2dPath,Box2dPath,Box2dPath]} Box2dDefinition
 */
/** instance is frozen
 * @readonly Point @param {number} x @param {number} y */
Block.Box2d = function Point(x, y) {
  /** @readonly */
  this.x = x;
  /** @readonly */
  this.y = y;
  Object.freeze(this);
};
Block.Box2d.prototype.toString = function () {
  return "x" + this.x + "y" + this.y;
};
/** @param {...PathArg[]|string|number} args */
Block.Box2d.generateBuildBox = function () {
  /** @type {{[key:number]:Box2dDefinition|undefined}} */
  var map = {},
    /** @type {Box2dDefinition[]} */
    defs = [],
    /** @type {{[key:string]:Block.Box2d|undefined}} */
    points = {},
    /** @readonly */
    AT = " at Block.Box2d.generateBuildBox.";
  /** @param {{x:number,y:number}[]} path @param {boolean} [flip] */
  function box2dArray(path, flip) {
    function box2dItem() {
      var x = path[j].x, y = path[j].y;
      var n = Math.sqrt((x - 1) * (x - 1) + (y + 1) * (y + 1));
      n > max ? max = n : 0;
      frozen.push(points[x + "_" + y] ||
        (points[x + "_" + y] = new Block.Box2d(x, y)));
    }
    /** @type {Block.Box2d[]} */
    var frozen = [], result;
    if (flip)
      for (var j = 0, max = 1; j < path.length; j++)
        box2dItem();
    else
      for (j = path.length, max = 1; j-- > 0;)
        box2dItem();
    (result =
      /** @type {Block.Box2d[]&{range:number}} */
      (frozen)
    ).range = max;
    return Object.freeze(result);
  }
  /** @param {PathArg[]|string} arg */
  function setBuildBox(arg) {
    if (arg === UDF)
      return console.warn("Found \"undefined\" type" + AT);
    var path = typeof arg == "object" ? arg.map(function (e) {
      return e instanceof Array ? {x: e[0], y: e[1]} : {x: e.x, y: e.y};
    }) : null;
    if (!path)
      return map[l++] = defs[+arg];
    for (var n = 3, rotations = [box2dArray(path, true)]; n-- > 0;) {
      path.forEach(function (e) {
        var x = -e.y;
        e.y = e.x - 2;
        e.x = x;
      });
      rotations.push(box2dArray(path, true));
    }
    path.forEach(function (e) {
      // vertical mirror, but it's done in horizontal position
      e.y = -e.y - 2;
    });
    for (n = 4; n-- > 0;) {
      path.forEach(function (e) {
        var x = -e.y;
        e.y = e.x - 2;
        e.x = x;
      });
      rotations.push(box2dArray(path));
    }
    if (rotations.length === 8)
      map[l++] = defs[defs.length] =
        /** @type {Box2dDefinition} */
        (Object.freeze(rotations));
    else
      throw new Error("the Box2dPath[] isn't 8 element tuple");
  }
  for (var i = 0, l = 690, a = arguments; i < a.length; i++)
    typeof a[i] == "number" ?
      l = a[i] :
      OP.call(map, l) ?
        console.error("Property ", l++, "already exists" + AT) :
        setBuildBox(a[i]);
  /** @type {{[key:string]:typeof defs[number]}} */
  var msDefs = {}, ba = box2dArray([]);
  /** @param {keyof Block.ID} name */
  function setMsBuildBox(name) {
    /** @type {{-readonly[T in keyof Box2dDefinition]:Box2dDefinition[T]}} */
    var rotations = [ba, ba, ba, ba, ba, ba, ba, ba], j = 8;
    for (; j-- > 0;) {
      var rect = Block.Size.highlightBlock(new Block(
          name,
          [0, 2, -2],
          /** @type {Rotation} */
          ([0, j < 4, 8 - j & 3])
        ));
      rotations[j] = box2dArray([
          {x: -rect.x, y: rect.y + rect.h},
          {x: -rect.x, y: rect.y},
          {x: -rect.x - rect.w, y: rect.y},
          {x: -rect.x - rect.w, y: rect.y + rect.h}
        ]);
    }
    var json = JSON.stringify(rotations[0]);
    map[i] = json in msDefs ?
      msDefs[json] :
      msDefs[json] = Object.freeze(rotations);
  }
  defs.length = 0;
  for (i = 1280; i < 2048; i++)
    if (i in Block.NAME)
      setMsBuildBox(Block.NAME[i]);
  return map;
};
Block.Box2d.VALUE = Block.Box2d.generateBuildBox(
  690,
  // def<definition index>: <dimensions> <shape> "<representative block>"
  // def0: 1x1 block "Block"
  [{x: 0, y: 0}, {x: 0, y: -2}, {x: 2, y: -2}, {x: 2, y: 0}],
  // [{x: 0, y: 0}, {x: 0, y: -1}, {x: 0, y: -2}, {x: 2, y: -2},
  // {x: 2, y: -1}, {x: 2, y: 0}], #riptesting
  "0",
  // def1: 1x1 wedge "Wedge"
  [
    {x: 0, y: 0},
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -1.75},
    {x: 0.25, y: 0}
  ],
  // def2: 1x2 wedge "Wedge 1x2"
  [
    {x: 0, y: 2},
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -1.625},
    {x: 0.25, y: 2}
  ],
  // def3: 1x4 wedge "Wedge 1x4"
  [
    {x: 0, y: 6},
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -1.5},
    {x: 0.125, y: 6}
  ],
  // def4: 1x1 pyramid "Pyramid"
  [
    {x: 0.875, y: 0},
    {x: 0, y: -1.75},
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -1.75},
    {x: 1.125, y: 0}
  ],
  // def5: 1x.5 block "Slab"
  [{x: 0, y: -1}, {x: 0, y: -2}, {x: 2, y: -2}, {x: 2, y: -1}],
  700, "0", "0", "1",
  // def6: 1x.5 wedge "Slab Wedge"
  function () {
    "v.0.2.34" + console.debug(":F for db community IDC anymore :p");
    return [{x: 0, y: -1}, {x: 0, y: -2}, {x: 2, y: -2}, {x: 2, y: -1}];
  }(),
  738,
  // def7: .5x.5 block "LED"
  [{x: 0, y: -1}, {x: 0, y: -2}, {x: 1, y: -2}, {x: 1, y: -1}],
  "0",
  // def8: 2x2 block "Medium Hydrogen Tank"
  [{x: 0, y: 2}, {x: 0, y: -2}, {x: 4, y: -2}, {x: 4, y: 2}],
  // def9: 3x4 block "Large Hydrogen Thruster"
  [{x: 0, y: 6}, {x: 0, y: -2}, {x: 6, y: -2}, {x: 6, y: 6}],
  "7", "0",
  // def10: 1x2 block "Medium Ion Thruster"
  [{x: 0, y: 2}, {x: 0, y: -2}, {x: 2, y: -2}, {x: 2, y: 2}],
  // def11: 2x3 block "Large Battery"
  [{x: 0, y: 4}, {x: 0, y: -2}, {x: 4, y: -2}, {x: 4, y: 4}],
  "0",
  754, "0", "8",
  // def12: 3x3 block "Large Hydrogen Tank"
  [{x: 0, y: 4}, {x: 0, y: -2}, {x: 6, y: -2}, {x: 6, y: 4}],
  "0", "8", "11", "0", "8", "12",
  770,
  // def13: 1x1 drill "Small Hydraulic Drill"
  [
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -1.375},
    {x: 1.125, y: 0},
    {x: 0.875, y: 0},
    {x: 0, y: -1.375}
  ],
  // def14: 1x1 weapon "Cannon"
  [
    {x: 0.75, y: 0},
    {x: 0.75, y: -1.125},
    {x: 0, y: -1.125},
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -1.125},
    {x: 1.25, y: -1.125},
    {x: 1.25, y: 0}
  ],
  // def15: 1x1 weapon_thicc "Rotary Cannon"
  [
    {x: 0.5, y: 0},
    {x: 0.5, y: -1.125},
    {x: 0, y: -1.125},
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -1.125},
    {x: 1.5, y: -1.125},
    {x: 1.5, y: 0}
  ],
  "14", "14", "14", "0",
  786,
  "0", "0", "0", "10", "0", "0", "0", "0", "0", "5", "0", "5", "5",
  802,
  "7", "0", "0", "0", "0", "0", "0", "0", "5", "7", "5", "7", "0",
  "0", "0", "0", "5", "5", "5", "5", "0", "0", "0",
  // def16: .5x1 block "Gauge"
  [{x: 0, y: 0}, {x: 0, y: -2}, {x: 1, y: -2}, {x: 1, y: 0}],
  "7", "5", "5",
  697,
  // def17: 1x1 smooth_corner "Smooth Corner"
  [
    {x: 0, y: 0},
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -1.625},
    {x: 1.625, y: -0.75},
    {x: 1.25, y: -0.375},
    {x: 0.375, y: 0}
  ],
  // def18: 1x2 smooth_corner "Smooth Corner 1x2"
  [
    {x: 0, y: 2},
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -1.25},
    {x: 1.5, y: 0.75},
    {x: 0.875, y: 1.75},
    {x: 0.375, y: 2}
  ],
  // def19: 1x4 smooth_corner "Smooth Corner 1x4"
  [
    {x: 0, y: 6},
    {x: 0, y: -2},
    {x: 2, y: -2},
    {x: 2, y: -0.75},
    {x: 1.375, y: 4},
    {x: 0.875, y: 5.5},
    {x: 0.25, y: 6}
  ]
);
Block.Box2d.warn = test_collbxs;
/** @param {[number,number][]} item */
Block.Box2d.generateGrid = function (item) {
  var arr =
    /** @type {Box2dPath} */
    (item.map(function (e) {
      return new Block.Box2d(e[0], e[1]);
    }));
  arr.range = item.reduce(function (prev, curr) {
    return [Math.max(
      Math.abs(prev[0]),
      Math.abs(prev[1]),
      Math.abs(curr[0]),
      Math.abs(curr[1])
    ), 0];
  })[0] * 2;
  return arr;
};
Block.Box2d.GRID = Object.freeze({
  Small: Block.Box2d.generateGrid(
    [[-8, 12], [-8, -14], [10, -14], [10, 12], [0, 0]]),
  Medium: Block.Box2d.generateGrid(
    [[-14, 20], [-14, -22], [16, -22], [16, 20], [0, 0]]),
  Large: Block.Box2d.generateGrid(
    [[-20, 30], [-20, -32], [22, -32], [22, 30], [0, 0]]),
  Dreambox: Block.Box2d.generateGrid(
    [[-98, 98], [-98, -100], [100, -100], [100, 98], [0, 0]]),
  Career: Block.Box2d.generateGrid(
    [[-10, 10], [-10, -12], [12, -12], [12, 10], [0, 0]]),
  Sandbox:  Block.Box2d.generateGrid(
    [[-20, 20], [-20, -22], [22, -22], [22, 20], [0, 0]])
});
/**
 * @callback Block.Box2d.Visualize
 * @param {Box2dPath|Block.Box2d[]} path @param {number} [x]
 * @param {number} [y] @param {boolean} [isBlock1] @returns {void} */
/** returns {(x:number,y:number,path:Box2dPath,isBlock1?:boolean)=>void}
 * @type {Block.Box2d.Visualize} callback */
Block.Box2d.visualize = function (path, x, y, isBlock1) {};
/** if using Box2dPath as collider, last point is the reference point
 * @param {ShipBlock|Box2dPath} forShape @param {ShipBlock[]} within
 * @param {boolean} [inside] @param {boolean} [inverted] */
Block.Box2d.collide = function (forShape, within, inside, inverted) {
  /** @typedef {{ax:number,by:number,c:number}} VRP */
  /** @param {Block.Box2d} pointA @param {Block.Box2d} pointB */
  function someVRPthing(pointA, pointB) {
    // nominal vector of A->B (a, b)
    var a = pointA.y - pointB.y, b = pointB.x - pointA.x;
    /** @see {VRP}: a*x + b*y + c = 0 it's an equtation */
    return {ax: a, by: b, c: -(a * pointA.x + b * pointA.y)};
    // (basically check equotation for points on that line)
  }
  //(GE('evil_result') || {}).innerText += block1.internalName + ";";
  /** !can only be used for lines known to intersect (v.0.1.67)
   * @param {VRP} vrp1 @param {VRP} vrp2 */
  function intersectionOfVRPs(vrp1, vrp2) {
    // coercion
    if (vrp2.ax !== 0)
      // multiplier to be able to subtract both equtations
      var n = vrp1.ax / vrp2.ax || vrp1.by / vrp2.by;
    else
      // multiplier, but ... from y coefficient
      n = vrp1.by / vrp2.by;
    // variables subtracting the equtasions
    var x = vrp1.ax - vrp2.ax * n, y = vrp1.by - vrp2.by * n;
    // resolving the equation (...?)
    if (Math.abs(x) < 1E-9)
      x = (-vrp1.by * (y = -(vrp1.c - vrp2.c * n) / y) - vrp1.c) /
        vrp1.ax;
    else if (Math.abs(y) < 1E-9)
      y = (-vrp1.ax * (x = -(vrp1.c - vrp2.c * n) / x) - vrp1.c) /
        vrp1.by;
    else {
      //er("Incorrect multiplication for x1: y1: x2: y2:" + vrp2.by) :
      console.error("Incorrect multiplication at collisioons.COLISNS");
      if (devt_debugger)
        debugger;
      return null;
    }
    return new Block.Box2d(x, y);
  }
  /** @returns {Block.Box2d[]|null} */
  function combineOutlines() {
    for (var i = path1.length, point1 = path1[0]; i-- > 0;) {
      var endpoint1 = path1[i];
      if (point1.x > endpoint1.x)
        /** oPrpdcr = original prependicular (shortened)
         * & 1 = line1 x1 == x2, & 2 = line1 y1 == y2,
         * & 8 = line2 x1 == x2, & 16 = line2 y1 == y2 */
        var oPrpdcr = 0, xMax1 = point1.x, xMin1 = endpoint1.x;
      else {
        xMin1 = point1.x;
        xMax1 = endpoint1.x;
        oPrpdcr = +(xMin1 === xMax1);
      }
      if (point1.y > endpoint1.y)
        var yMax1 = point1.y, yMin1 = endpoint1.y;
      else {
        yMin1 = point1.y;
        yMax1 = endpoint1.y;
        oPrpdcr |= +(yMin1 === yMax1 && 2);
      }
      for (var j = path2.length, point2 = path2[0]; j-- > 0;) {
        // prpdcr = local prependicular (shortened)
        var endpoint2 = path2[j], prpdcr = oPrpdcr, intersect = null;
        if (prpdcr) {
          prpdcr |= +(point2.x === endpoint2.x && 8);
          prpdcr |= +(point2.y === endpoint2.y && 16);
          //(GE('evil_result') || {}).innerText += block1.internalName + "; ";
          // get intersection point for prependicular lines
          intersect = prpdcr === 17 ?
            new Block.Box2d(point1.x, point2.y) :
            prpdcr === 10 ?
              new Block.Box2d(point2.x, point1.y) :
              null;
        }
        if (prpdcr < 3)
          // get intersection point for crossing lines
          intersect = intersectionOfVRPs(
            someVRPthing(point1, endpoint1),
            someVRPthing(point2, endpoint2)
          );
        else if (prpdcr === 9 || prpdcr === 18)
          // paralel lines do not have intersection point but may collide
          // except for collision based selection
          intersect = new Block.Box2d(NaN, NaN);
        if (intersect) {
          x = intersect.x, y = intersect.y;
          if (point2.x > endpoint2.x)
            var xMax2 = point2.x, xMin2 = endpoint2.x;
          else {
            xMin2 = point2.x;
            xMax2 = endpoint2.x;
          }
          if (point2.y > endpoint2.y)
            var yMax2 = point2.y, yMin2 = endpoint2.y;
          else {
            yMin2 = point2.y;
            yMax2 = endpoint2.y;
          }
          if ((x !== x || y !== y) && !inside) {
            if (
              // paralel vertical lines on x axis (xMin<i> === xMax<i>)
              prpdcr === 9 ?
                // lines are same position
                xMax1 === xMax2 &&
                  // (vertical) lines are the same direction
                  (point1.y === yMin1) === (point2.y === yMin2) &&
                  // line segments are overlaping
                  yMax1 > yMin2 && yMin1 < yMax2 :
                // paralel horizontal lines on y axis (yMin<i> === yMax<i>)
                prpdcr === 18 &&
                  // lines are same position
                  yMax1 === yMax2 &&
                  // (horizontal) lines are the same direction
                  (point1.x === xMin1) === (point2.x === xMin2) &&
                  // line segments are overlaping
                  xMax1 > xMin2 && xMin1 < xMax2
            ) {
              return [point1, endpoint1, point2, endpoint2];
            } else
              prpdcr !== 9 && prpdcr !== 18 &&
                console.error("Detected NaN at comparing part.COLISNS");
          } else if (
            (xMin1 === xMax1 ?
              y > yMin1 && y < yMax1 :
              x > xMin1 && x < xMax1) && (xMin2 === xMax2 ?
                y > yMin2 && y < yMax2 :
                x > xMin2 && x < xMax2)
          ) {
            return [point1, endpoint1, point2, endpoint2];
          }
        }
        point2 = endpoint2;
      }
      point1 = endpoint1;
    }
    return null;
  }
  var test_message = "";
  /** index 0 of checkerPoint is used as originally point1 argument
   * @param {Block.Box2d[]} checkerPoint @param {Block.Box2d[]} path */
  function insides(checkerPoint, path) {
    /** or isIntersect name? dos checker intersections through points */
    function pntBIntersect() {
      // @param {boolean} vertical
      // in the direction of path:
      // starting endpoint (pntA) of currently checked
      // line segment is laying on the checker line
      // the nextPoint was correct, but I screwed up actually
      // the entire order (hopefully swapping pntA with pntB's enough)
      var nextPnt = path[(j + 2) % path.length];
      // if current line segment is laying horizontal on checker line
      return (pntA.y === y ?
        // if previous line is also horizontal
        nextPnt.y !== y &&
          //?? >v ^< ' (if first A to second B directs to right)
          // should match (next line going up)??
          pntB.x > pntA.x === nextPnt.y > y :
        // else if directions and angle of both segments makes a boundary
        nextPnt.y === y ?
          // '270 degrees or what, works only for inside corners <v ^>'
          pntA.y < y === pntB.x < nextPnt.x :
          // line aiming up must match with non-horizontal line
          // aiming the other way
          pntA.y > y === nextPnt.y < y) ?
        pntB = new Block.Box2d(
            pntA.x,
            pntA.y + (pntB.x > pntA.x ? 1 : -1)
          ) :
        null;
      // not even this BRUH
    }
    var point = checkerPoint[0], pntB = path[0];
    var y = point.y, before = 0, at = 0, after = 0;
    var a1 = new Block.Box2d(point.x - 512, y),
      b1 = new Block.Box2d(point.x + 512, y);
    // checking being inside other block using horizontal checker line
    for (var j = path.length; j-- > 0;) {
      var pntA = path[j];
      path.length && test_debugbox2collisions(checkerPoint || path) &&
        Block.Box2d.visualize([pntB, pntA, a1, b1]);
      if (pntB.y > pntA.y) {
        var yMax = pntB.y, yMin = pntA.y;
      } else {
        yMin = pntB.y;
        yMax = pntA.y;
      }
      // checks for line segment not itersecting checker line
      if (
        pntB.y === y ? !pntBIntersect() :
          // WHY ARENT YOU LIKE <= AND >= ???
          yMax <= y || yMin >= y
      ) {
        // second point will be the starting (first) one in next segment
        pntB = pntA;
        continue;
      }
      var intersect = pntB.x === pntA.x ?
        // line is vertical, just use a point at the prependicular
        new Block.Box2d(pntB.x, y) :
        intersectionOfVRPs(
          {ax: 0, by: -1, c: y},
          someVRPthing(pntB, pntA)
        );
      if (intersect) {
        x = intersect.x;
        if (x === pntA.x) {
          ;
        }
        // direction of line segment, which must be only non-horizontal
        // second pntB under first pntA means that current line segment
        // makes a entering (left) boundary, otherwise its end boundary
        var n = pntA.y < pntB.y ? 1 : -1;
        /** @TO_DO ABANDONED UNFINISHED finish fixing at */
        x < point.x ? before += n : x > point.x ? after += n : at += n;
        // x < point.x ? before += n : after += n;
        // How to use test_debugbox2collisions:
        // devt_debugger && rend_collisions &&
        // console.log("before:", before, "at:, at", "after:", after);
      }
      pntB = pntA;
    }
    // devt_debugger && rend_collisions &&
    //   console.log("before:", before, "at:", at, "after:", after);
    test_message = "before: " + before + " at: " + at + " after: " + after;
    if (before & after & 1) {
      Block.Box2d.visualize(path1.slice(), x1, y1);
      return [];
    }
    return null;
  }
  /** @param {ShipBlock} block @param {readonly Box2dPath[]|undefined} def */
  function transformPath(block, def) {
    if (!def)
      return;
    var rot = block.rotation, path = def[+rot[1] * 4 + rot[2]];
    var x = block.position[1], y = block.position[2], done = [];
    (done =
      /** @type {Box2dPath} */
      (path.map(function (e) {
        // might be modified to use cos sin for more angles
        return new Block.Box2d(e.x + x, e.y + y);
      }))
    ).range = path.range;
    return done;
  }
  if (!(forShape instanceof Array)) {
    var temporary = transformPath(forShape,
      Block.Box2d.VALUE[Block.ID[forShape.internalName]]);
    var x1 = forShape.position[1], y1 = forShape.position[2];
  } else {
    x1 = Array.last(forShape).x;
    y1 = Array.last(forShape).y;
    (temporary =
      /** @type {Box2dPath} */
      (forShape.slice(0, -1))).range = forShape.range;
  }
  if (!temporary) {
    Block.Box2d.warn &&
      console.warn("Uhm, trying to collide block without collisions?");
    return [];
  } else
    var path1 = temporary;
  /** @type {ShipBlock[]} */
  var colliding = [], range1 = test_collbxs ? Infinity : path1.range;
  Block.Box2d.visualize(path1, x1, y1, true);
  for (var i = within.length; i-- > 0;) {
    var block2 = within[i], pos2 = block2.position, path2, result;
    if (devt_debugger && (test_bugged || {})[block2.internalName + ' ' +
      block2.position + ' ' + block2.rotation] === forShape)
      debugger;
    temporary = transformPath(block2,
      Block.Box2d.VALUE[Block.ID[block2.internalName]]);
    if (!temporary || block2 === forShape)
      continue;
    var x = Math.abs(x1 - pos2[1]), y = Math.abs(y1 - pos2[2]);
    if (Math.sqrt(x * x + y * y) >= range1 + (path2 = temporary).range)
      continue;
    Block.Box2d.visualize(path2, pos2[1], pos2[2], false);
    if (inside) {
      // inside modes dectects outside blocks actaully lol
      // ...it's becuase of blocks needed to be visualised for Ship.check
      result = path2.slice();
      if (/(?:Block|Smooth Corner 1x2) 0,-\d,-1\d/.test(block2.internalName+
       ' '+block2.position+' '+block2.rotation) && devt_debugger)
       debugger;
      // each of the blocks within gets to be the checker
      if (insides(path2, path1))
        result = null;
      result && Block.Box2d.visualize(result, x, y);
      result = combineOutlines() || result;
    } else {
      // otherwise it's collision mode
      result = combineOutlines();
      //for (var j = path1.length && path2.length; !result && j-- > 0;)
      if (!result)
        result = insides(path1, path2) || insides(path2, path1);
    }
    // inverted negates the condition for detecting a block
    !inverted === !!result && colliding.push(block2);
    if (!devt_debugger && result && test_bugged)
      test_bugged[block2.internalName + ' ' + block2.position + ' ' +
        block2.rotation] = forShape;
    result && Block.Box2d.visualize(result);
  }
  return colliding;
};
Object.freeze(Block);

/** neccesary ln Logic editing mode because of logicPosition and
 * logicBlockIndex properties, useless to be used for not logic blocks
 * @param {Block} block @param {number} index -1 for no index
 * @param {Ship|(Logic<any>|undefined)[]} ship used to get nodeList */
function LogicBlock(block, index, ship) {
  this.internalName = block.internalName;
  this.position =
    /** @type {XYZPosition} */
    (block.position.slice());
  this.rotation = block.rotation;
  this.properties =
    /** more strict block.properties makes editing logic nodes easier
     * @type {typeof block.properties&{nodeIndex:number[]}} */
    (function (prop, logicBlock) {
      var logic = Logic.VALUE[Block.ID[block.internalName]] || [];
      var ni = prop.nodeIndex instanceof Array ?
        prop.nodeIndex :
        prop.nodeIndex = [];
      if (ni.length !== logic.length)
        console.warn("Why does block id: " + index + " have " +
          (ni.length > logic.length ? "more" : "less") +
          " nodeIdentifier (nodeIndex property) slots?", block);
      /** @type {Logic<any>|undefined} */
      var node, nodeList = ship instanceof Array ?
        ship :
        ship.prop && ship.prop.nodeList || [];
      for (var j = logic.length, l = ni.length; j-- > l;) {
        node = new Logic(logic[j].type, 0, 0);
        ni[j] = nodeList.push(node) - 1;
        node.owner = logicBlock;
      }
      for (j++; j-- > 0;)
        if (!(node = nodeList[ni[j]]) || !node.owner)
          console.error("LogicBlock: node or node.owner is missing.");
        else if (node.owner !== block)
          console.error("LogicBlock: wrong owner:", node.owner, block);
        else
          node.owner = logicBlock;
      return prop;
    }(block.properties, this));
  this.getPhysics = block.getPhysics;
  this.logicPosition = block.position;
  /** while in Logic mode it stores index of the block in Ship Ship.Mode */
  this.logicBlockIndex = index;
  Object.seal(this);
}
__extends(LogicBlock, Block);

/** @typedef {0|1|2|3} Edit.Type commands enum @typedef {0} Edit.Save */
/** @typedef {1} Edit.Target @typedef {2} Edit.This @typedef {3} Edit.Undo */
/** @typedef {Edit.save} Ship.clone set second param (copy) to 1 */
/**
 * @typedef {((slab?:boolean)=>any)|((ids:number[])=>any)} EditSomeCommand
 * @typedef {(x:number,y:number,z:number,block:any)=>any} EditBlockCommand
 * @typedef {(...args:number[])=>any} EditNumberCommand
 * @typedef {(ids:number[],color:number)=>any} EditColorCommand
 * @typedef {(block:number)=>any} EditSelectCommand
 * @typedef {EditBlockCommand|EditNumberCommand|EditSomeCommand|
 * EditColorCommand|EditSelectCommand} EditThisCommand
 * @typedef {(target:Ship,...args:number[])=>any} EditTargetCommand */
/** @typedef {((ship?:Ship,cmd?:string)=>void)&{id?:string}} EditListner */
// A concept for undo redo history implementation
/** class/namespace tp handle editing history, toJSON method in use,
 * static methods are for selection based editing!
 * @param {string} command methodName path
 * @param {string} args stringified Array @param {Edit.Type} type */
function Edit(command, args, type) {
  /** @type {Edit.Type} commands enum */
  this.type = type;
  this.command = command;
  this.args = args;
  /** if not 0, it holds temporary reference to:
   * @see {Edit.Undo} or closest quicksave of ship to start from */
  // when Edit.historyAt crawls edits list for progression path
  // it assigns a 0 or reference to what was skipped by undone
  this.next = 0;
  Object.seal(this);
}
// what about buildReplace options kind !!?
// > if an Edit command uses settings, it must contain optional
// parameters for them
/** @type {(EditListner|undefined)[]} */
Edit.listeners = [];
Edit.prototype.toString = function () {
  if (this.args[0] !== "[" || this.args.slice(-1)[0] !== "]")
    return "\"Error: args is not arguments array (" + this.type + " " +
      this.command + ")\"";
  return "[" + this.type + ",\"" + this.command + "\"," + this.args + "]";
};
Edit.prototype.toJSON = function () {
  try {
    var args = JSON.parse(this.args);
  } catch (e) {
    console.error(e);
    args = this.args;
  }
  return [this.type, this.command, args];
};
/** quicksaving/loading and also used to reset setting history
 * @overload @param {Ship} target tp be saved @returns {Ship}
 * @overload @param {string} target to be loaded from history
 * @returns {void} @param {Ship} target @param {safe} [saved] */
Edit.save = function (target, saved) {
  if (target.getMode().mode !== "Ship") {
    console.error("can't use Edit.save while not in Ship mode");
    return target;
  }
  if (!saved || typeof saved != "object") {
    target.history.push(new Edit(
      "Edit.save",
      JSON.stringify([target.toJSON(true)]),
      /** @type {Edit.Save} */
      (0)
    ));
    return target;
  }
  var clone = Ship.fromObject(saved);
  target.selection.length = 0;
  target.name = clone.name;
  target.gameVersion = clone.gameVersion;
  target.dateTime = clone.dateTime;
  target.blocks = clone.blocks;
  target.prop = clone.prop;
  return target;
};
Edit.applyCommand = (
  /** Finally reliazed how the overloads work with JSDoc
   * @overload @param {Ship} target @param {EditThisCommand} cmd
   * @param {...any} _inputs @returns {void}
   * @overload @param {EditTargetCommand} cmd @param {Ship} target
   * @param {...any} _inputs @returns {void}
   * @param {EditTargetCommand|Ship} cmdOrThis
   * @param {Ship|EditThisCommand} [targetOrCmd]
   * @param {...any[]} [_inputs] */
  function (cmdOrThis, targetOrCmd, _inputs) {
    var isThis = cmdOrThis instanceof Ship,
      args = JSON.stringify([].slice.call(arguments, 2)),
      /** @type {Ship} */
      target = cmdOrThis instanceof Ship ?
        cmdOrThis :
        targetOrCmd || arguments[1],
      /** @type {(this:Ship|undefined,...args:any)=>any} *uck this sh**/
      command = typeof cmdOrThis == "function" ?
        cmdOrThis :
        typeof targetOrCmd == "function" ? targetOrCmd : console.error;
    try {
      isThis ?
        command.apply(target, JSON.parse(args)) :
        command.apply(UDF, (function (arr) {
          arr.unshift(target);
          return arr;
        })(JSON.parse(args)));
    } catch (err) {
      if (/Range ?Error:/i.test("" + err))
        debugger;
      console.error("applying command failed, resseting history", err);
      Edit.redo(target);
      return;
    }
    var item = new Edit(
      Data.getFunctionName(command),
      args,
      /** @type {Edit.Target|Edit.This} */
      (+isThis + 1)
    )
    item.command === "anonymous" ? 0 : target.history.push(item);
    if (target === ship)
      for (var i = 0, l = this.listeners.length; i < l; i++)
        (this.listeners[i] || F)(ship, item.command);
  }
);
/** @param {Ship} target @param {number} index */
Edit.historyAt = function (target, index) {
  var edits = target.history, last = Array.last(edits);
  if (!(index in edits))
    return console.error("Index: " + index +
      " is out of range for editing history");
  if (last.type === 3) {
    last.args = "[" + (index) + "]";
    if (index >= edits.length - 2)
      index = --edits.length - 1;
  } else if (index === edits.length - 1)
    console.info("Executing undo history restart");
  else
    edits.push(last = new Edit(
      "Edit.undo",
      "[" + index + "]",
      /** @type {Edit.Undo} */
      (3)
    ));
  // check all the relevant references/jumps with Edit.undo-s
  for (var i = index, n = 0, lmax = 0xffff; i > 0;) {
    if (edits[n = i].type ===
        /** @type {Edit.Save} */
        (0)) {
          edits[0].next = n;
          break;
        }
    if (edits[n = i].type ===
        /** @type {Edit.Undo} */
        (3) ?
          edits[i = +edits[i].args.slice(1, -1)].next = n :
          edits[--i].next = 0) {
      i < n ? i : console.error("Edit.Undo refers forward");
    }
  }
  try {
    for (i = 0; i <= index && lmax-- > 0; i++) {
      /** @type {unknown} */
      var property = self, args = JSON.parse((last = edits[i]).args);
      for (var path = last.command.split("."); path.length;)
        if (property instanceof Object)
          property = property[path.shift() || ""];
      if (typeof property != "function") {
        console.error("edits[" + i + "].command isn't function property");
        continue;
      }
      var command = property;
      if (!(args instanceof Array))
        console.warn("edit.args is not an Array");
      /** @see {Edit.This} */
      if (last.type === 2)
        command.apply(target, args);
      /** @see {Edit.Undo} */
      else if (last.type !== 3)
        command.apply(UDF, [
          /** @type {any} */
          (target)
        ].concat(args));
      if (last.next > i)
        // this was an interesting to find what bug it is bug v.0.2.4
        i = last.next - 1;
    }
  } catch (e) {
    console.error("Executing Edit commands failed misserably, " +
      "at index: " + i + " command: " + edits[i], e);
    // save Ship before completely throwing an error
    Edit.save(target);
  }
};
/** @param {Ship} target */
Edit.undo = function (target) {
  var edits = target.history, last = Array.last(edits);
  var index = last && last.type === 3 ?
    +last.args.slice(1, -1) :
    edits.length - 1;
  Edit.historyAt(target, index - +!!index);
};
/** @param {Ship} target */
Edit.redo = function (target) {
  var edits = target.history, last = Array.last(edits);
  var index = last && last.type === 3 ?
    +last.args.slice(1, -1) :
    edits.length - 1;
 Edit.historyAt(target, index + +!!(index < edits.length - 1));
};
Edit.rotate =
  /** @type {Edit.Primitive.rotate} */
  (function (target, rx, ry, rz) {
    arguments.length > 2 ?
      Edit.applyCommand(Edit.Primitive.rotate, target, rx) :
      Edit.applyCommand(Edit.Primitive.rotate, target, rx, ry, rz);
  });
/** @type {Edit.Primitive.move} */
Edit.move = function (target, x, y, z) {
  var cmd = Edit.Primitive.move;
  Edit.applyCommand(cmd, target, x, y, z);
};
/** @type {Edit.Primitive.paint} */
Edit.paint = function (target, color) {
  var cmd = Edit.Primitive.paint;
  Edit.applyCommand(cmd, target, color);
};
/** @type {Edit.Primitive.oldUIColor} */
Edit.oldUIColor = function (ids, color) {
  /** @type {Ship["setSelected"]} */
  var cmd = Ship.prototype.setSelected;
  Edit.applyCommand(this, cmd, ids);
  Edit.applyCommand(Edit.Primitive.paint, this, color);
};
/** @type {Edit.Primitive.oldUIMove} */
Edit.oldUIMove = function (ids) {
  var cmd = Edit.Primitive.oldUIMove;
  Edit.applyCommand(this, cmd, ids);
};
/** @type {Edit.Primitive.oldUIRotate} */
Edit.oldUIRotate = function (ids) {
  var cmd = Edit.Primitive.oldUIRotate;
  Edit.applyCommand(this, cmd, ids);
};
/* @param {Ship} target @param {number} x @param {number} y
 * @param {number} z @param {ShipBlock} tile */
/** @type {(target:Ship,x:number,y:number,z:number,tile:ShipBlock)=>void} */
Edit.place = function (target, x, y, z, tile) {
  /** @type {Ship["placeBlock"]} */
  var cmd = Ship.prototype.placeBlock;
  Edit.applyCommand(target, cmd, x, y, z, tile);
};
/** @type {(target:Ship,selection?:(number|ShipBlock)[])=>void} */
Edit.select = function (target, selection) {
  /** @param {(number|ShipBlock)[]} raw  */
  function compress(raw) {
    for (var i = raw.length, compressed = []; i-- > 0;) {
      var item = raw[i], index = typeof item == "number" ?
        item :
        target.blocks.indexOf(item);
      index < 0 ?
        console.error("Selected ShipBlock was not found:", item) :
        compressed.push(index);
    }
    return compressed;
  }
  /** @type {Ship["setSelected"]} */
  var cmd = Ship.prototype.setSelected;
  arguments.length > 1 && selection ?
    Edit.applyCommand(target, cmd, compress(selection)) :
    Edit.applyCommand(target, cmd);
};
/** @type {(target:Ship,block:number|ShipBlock,subtract?:boolean)=>void} */
Edit.changeSelection = function (target, block, subtract) {
  var cmd = Edit.Primitive.changeSelection;
  var index = typeof block == "number" ?
    block :
    target.blocks.indexOf(block);
  if (index < 0)
    return console.error("Selected ShipBlock was not found:", block);
  Edit.applyCommand(cmd, target, subtract ? -1 - index : index);
};
// /** @param {Ship} target */
// Edit.mirror = function (target) {
//   Edit.applyCommand(Edit.Primitive.mirror, target);
// };
/** @type {Edit.Primitive.remove} */
Edit.remove = function (target) {
  var cmd = Edit.Primitive.remove;
  Edit.applyCommand(cmd, target);
};
/** taken from: https://stackoverflow.com/a/47593316
 * @param {number} seed @see {Ship.dateTime} */
Edit.randSFC32 = function (seed) {
  var a = seed, b = seed, c = seed, d = seed;
  return function() {
    a |= 0; b |= 0; c |= 0; d |= 0;
    var t = (a + b | 0) + d | 0;
    d = d + 1 | 0;
    a = b ^ b >>> 9;
    b = c + (c << 3) | 0;
    c = (c << 21 | c >>> 11);
    c = c + t | 0;
    return (t >>> 0) / 4294967296;
  };
};
/** namespace for original Edit methods
 * @namespace @typedef {never} Edit.Primitive @returns {never} */
Edit.Primitive = function () {
  throw new TypeError("Illegal constructor");
};
Edit.Primitive.rotate = (
  /** rotates Dr ships as well as db vehicles
   * @overload @param {Ship} target rotate on DBVE Rotation basis
   * @param {number} rx @returns {void}
   * @overload @param {Ship} target rotate using Block.rotate
   * @param {number} rx @param {number} ry @param {number} rz
   * @returns {void} @param {Ship} target @param {number} rx
   * @param {number} [ny] @param {number} [nz] */
  function (target, rx, ny, nz) {
    if (typeof ny != "number") {
      var ry = 0, rz = 0, applyRotation = function (rot) {
        rot[2] =
          /** @type {0|1|2|3} */
          (rot[2] + rx & 3);
      };
      rx *= 90;
    } else {
      ry = ny;
      rz = nz || 0;
      applyRotation = function (rot) {
        Block.rotate(rot, rx, ry, rz);
      };
    }

    rx >= 0 && rx < 4 ? rx |= 0 : rx = Math.round(rx / 90) % 4 + 4 & 3;
    ry >= 0 && ry < 4 ? ry |= 0 : ry = Math.round(ry / 90) % 4 + 4 & 3;
    rz >= 0 && rz < 4 ? rz |= 0 : rz = Math.round(rz / 90) % 4 + 4 & 3;
    /** @type {XYZPosition} */
    var temp = [0, 0, 0], i = 0, rot = 0, edtA = [0, 1, 2, 0, 0, 0];
    var selection = target.selection;
    /** @param {number} ax ; */
    function prcsAxis(ax) {
      if (ax) {
        var a = i > 1 ? 0 : i + 1, b = i < 1 ? 2 : i - 1;
        if (ax === 2)
          var m = edtA[a], n = edtA[b];
        else
          var m = edtA[b], n = edtA[a];
        edtA[a] = ax < 3 ? m & 4 ? m & 3 : m | 4 : m;
        edtA[b] = ax > 1 ? n & 4 ? n & 3 : n | 4 : n;
      }
      edtA[i++ | 4] = ax * 90;
    }
    prcsAxis(rx);
    prcsAxis(ry);
    prcsAxis(rz);
    for (i = 0; i < selection.length; i++) {
      /** @type {Block.Size|undefined} */
      var size, pos = selection[i].position;
      var id = Block.ID[selection[i].internalName];
      temp[0] = pos[0];
      temp[1] = pos[1];
      temp[2] = pos[2];
      if (id > 1279 && (size = Block.Size.VALUE[id])) {
        rot = selection[i].rotation[2];
        var top = size.t / 2, left = size.l / 2;
        rot === 1 ? temp[1] -= top : rot === 2 ? temp[1] -= left : 0;
        rot === 2 ? temp[2] -= top : rot === 3 ? temp[2] -= left : 0;
        pos[1] = edtA[1] & 4 ? -temp[edtA[1] & 3] : temp[edtA[1] & 3];
        pos[2] = edtA[2] & 4 ? -temp[edtA[2] & 3] : temp[edtA[2] & 3];
        rot = rot + rx & 3;
        rot === 1 ? pos[1] += top : rot === 2 ? pos[1] += left : 0;
        rot === 2 ? pos[2] += top : rot === 3 ? pos[2] += left : 0;
        applyRotation(selection[i].rotation);
        continue;
      }
      for (var n = 3; n-- > 0;)
        pos[n] = edtA[n] & 4 ? -temp[edtA[n] & 3] : temp[edtA[n] & 3];
      applyRotation(selection[i].rotation);
    }
  }
);
/**
 * @param {Ship} target
 * @param {number} x @param {number} y @param {number} z */
Edit.Primitive.move = function (target, x, y, z) {
  for (var aar = target.selection, i = aar.length; i-- > 0;) {
    var pos = aar[i].position;
    pos[0] += x;
    pos[1] += y;
    pos[2] += z;
  }
};
/** @param {Ship} target @param {number} color */
Edit.Primitive.paint = function (target, color) {
  var colorName = Color.NAME[color] || null;
  target.selection.forEach(color === -1 ?
    function (e) {
      e.properties.color = Color.getDefault(e.internalName);
    } :
    function (e) {
      e.properties.color = colorName;
    });
};
// end of taken
/** @this {Ship} @param {number[]} ids @param {number} color */
Edit.Primitive.oldUIColor = function (ids, color) {
  /** @type {keyof Color.ID|""} */
  var name = Color.NAME[color] || "";
  for (var i = 0, arr = this.blocks; i < ids.length; i++)
    arr[ids[i]].properties.color = name;
};
/** @this {Ship} @param {number[]} ids */
Edit.Primitive.oldUIMove = function (ids) {
  for (var i = 0, arr = this.blocks; i < ids.length; i++) {
    var pos = arr[ids[i]].position;
    pos[1] & 1 ?
      pos[2] & 1 ? --pos[1] : ++pos[2] :
      pos[2] & 1 ? --pos[2] : ++pos[1];
  }
};
/** @this {Ship} @param {number[]} ids */
Edit.Primitive.oldUIRotate = function (ids) {
  for (var i = 0, arr = this.blocks; i < ids.length; i++) {
    var o = arr[ids[i]], rot = o.rotation[2];
    if ([
        "Slab Wedge",
        "Wedge",
        "Wedge 1x2",
        "Wedge 1x4",
        "Smooth Corner",
        "Smooth Corner 1x2",
        "Smooth Corner 1x4",
        "Glass Wedge"
      ].indexOf(o.internalName) >= 0 && rot === 3) {
      o.rotation[1] = !o.rotation[1];
    }
    //@ts-expect-error
    o.rotation[2] = rot + 1 & 3;
  }
};
/** @param {Ship} target @param {number} index */
Edit.Primitive.changeSelection = function (target, index) {
  var block = target.blocks[index < 0 ? -1 - index : index];
  var selected = target.selection.indexOf(block);
  index < 0 === selected > -1 ? index < 0 ?
    target.selection.splice(selected, 1) :
    target.selection.push(block) : 0;
};
// /** @param {Ship} target @param {number} _mode */
// Edit.Primitive.mirror = function (target, _mode) {
//   ;
// };
/** does not completely erase target.selection, just removes them
 * from blocks list @param {Ship} target */// @param {number[]} ids
Edit.Primitive.remove = function (target) {
  var all = target.blocks, selection = target.selection;
  var block = all[0], logics = target.prop && target.prop.nodeList || [];
  for (var i = 0, index = -1; i < selection.length; i++) {
    // if (all[index = ids[i]] !== (block = selection[i]))
    //   continue;
    if ((index = all.indexOf(block = selection[i])) === -1)
      continue;
    Logic.removeLogic(block, logics);
    all.splice(index, 1);
  }
};
/** class for old Deltarealm base64 prototype keys code
 * @namespace @typedef {never} Edit.Ship @returns {never} */
Edit.Ship = function EditShip() {
  throw new TypeError("Illegal constructor");
};
Edit.Ship.rotateBlock = function () {};
Edit.Ship.flipBlock = function () {};
Data.nameMethods(Edit);

// v.0.2.41 for use in nodejs
// var Dbve = require("./dist/code/code.js"), Ship = Dbve.Ship,
// Block = Dbve.Block, Data =...
/**
 * @typedef {Block[]&{target?:Ship,id:number}} EditSelection
 * @TODO BlockSelection can be used only with its target
 * a Blueprint with deep copied logics should be used instead
 * BlockSelection is even EditSelection now and is not used at all */
/**
 * @typedef {{nodeList:(Logic|undefined)[],nodeConnections:number[][],
 * customInputs:Ship.CustomInput[],launchpadSize:number,gridSize:
 * Ship.Grid,fileName:string,thumbImg?:ShipThumbnail}} KnownShipProperties
 * @typedef {{[key:string]:unknown}&{[K in keyof KnownShipProperties]?:
 * KnownShipProperties[K]}} ShipProperties
 * @see {Logic} @see {Ship.CustomInput}
 * @typedef {"Ship"|"Logic"|"Save"} EditMode
 * @typedef {HTMLCanvasElement|HTMLImageElement|null} ShipThumbnail */
/** class is frozen, toJSON methods in use
 * @param {string} name
 * @param {number[]} version
 * @param {string} time
 * @param {ShipBlock[]} blocks
 * @param {ShipProperties|null} [properties=null]
 * @param {Ship.Mode} [mode=new Ship.Mode("Ship")]
 * for usuall ship creation ues @see {Ship.fromObject} */
function Ship(name, version, time, blocks, properties, mode) {
  this.name = name;
  this.gameVersion = version;
  this.dateTime = time;
  /** @type {(Block|LogicBlock)[]} */
  this.blocks = blocks;
  /** Ship properties (shortcut name since it is db/dr non-standard) */
  this.prop = properties || null;
  this.getMode = __private(mode || new Ship.Mode("Ship", this));
  this.getPhysics = Physics.Ship.INIT;
  /** @type {Edit[]} */
  this.history = [];
  /** @type {ShipBlock[]} */
  this.selection = [];
  /** @type {ShipThumbnail} */
  this.thumbnail = null;
  Object.seal(this);
}
/** @readonly @type {57} significantVersion: 57 (integer) *///@ts-ignore
Ship.VERSION = 57;
Ship.prototype.edit = Edit.Ship;
Ship.prototype.selectRect = (
  /**
   * @overload @returns {ShipBlock[]}
   * @overload @param {number} x0 @param {number} x1 @param {number} y0
   * @param {number} y1 @param {number} z0 @param {number} z1
   * @returns {ShipBlock[]} @this {Ship} */
  function (x0, y0, z0, x1, y1, z1) {
    // n first coordinate is stored as temporary
    var x = x0, y = y0, z = z0, selected = this.selection;
    var i = selected.length = 0, all = this.blocks;
    if (typeof x == "number") {
      // if the second coordinate is greater as supposed
      //   n0 will become the second coordinate
      //   else n0 already is second one, temporary is set to first
      x1 > x0 ? x0 = x1 : x = x1;
      y1 > y0 ? y0 = y1 : y = y1;
      z1 > z0 ? z0 = z1 : z = z1;
    } else {
      for (; i < all.length; i++)
        selected.push(all[i]);
    }
    for (; i < all.length; i++) {
      var pos = all[i].position;
      if (pos[0] < x || pos[0] > x0 ||
        pos[1] < y || pos[1] > y0 || pos[2] < z || pos[2] > z0)
        continue;
      selected.push(all[i]);
    }
    return selected;
  }
);
/** skipping selection parameter selects all blocks
 * @this {Ship} @param {number[]} [selection] */
Ship.prototype.setSelected = function (selection) {
  var ship = this, selected = ship.selection;
  if (selection)
    for (var i = selected.length = selection.length; i-- > 0;)
      selected[i] = ship.blocks[selection[i]];
  else
    for (var i = selected.length = ship.blocks.length; i-- > 0;)
      selected[i] = ship.blocks[i];
};
/** @deprecated use @see {Ship.prototype.removeBlocks} @this {Ship} */
Ship.prototype.removeRect = function (x0, y0, z0, x1, y1, z1) {
  var x = x0, y = y0, z = z0, selected = [];
  x1 > x0 ? x0 = x1 : x = x1;
  y1 > y0 ? y0 = y1 : y = y1;
  z1 > z0 ? z0 = z1 : z = z1;
  for (var all = this.blocks, i = all.length; i-- > 0;) {
    var pos = all[i].position;
    if (pos[0] < x || pos[0] > x0 || pos[1] < y || pos[1] > y0 ||
      pos[2] < z || pos[2] > z0)
      continue;
    Logic.removeLogic(all[i], ship.prop && ship.prop.nodeList || []);
    all[i] = Array.last(all);
    all.length--;
  }
  // var deletion = this.selectRect(xl, yt, zr, xr, yb, zf);
  // /** @TO_DO optimize deleting with custom logics deletion */
  // for (var i = deletion.length; i-- > 0;)
};
/** @this {Ship} */
Ship.prototype.replaceRect = function (x0, y0, z0, x1, y1, z1) {
  // https://stackoverflow.com/a/424445 backup random number solution
  var selected = this.selection;
  if (!selected.length)
    return console.warn("No blocks selected.");
  var x = x0, y = y0, z = z0, blocks = [], rand = Edit.randSFC32(0);
  // x becomes x_min and x0 becomes x_max
  x1 > x0 ? x0 = x1 : x = x1;
  y1 > y0 ? y0 = y1 : y = y1;
  z1 > z0 ? z0 = z1 : z = z1;
  /** @param {Ship} ship */
  function pushBlock(ship) {
    // console.log(x, y, z, x0, y0, z0, x1, y1, z1);
    var idx = Math.floor(rand() * selected.length);
      // looking for short and suitable name of random block from selection
    var one = selected[idx], name = one.internalName;
    var pos = one.position, properties = one.properties;
    return ship.blocks[ship.blocks.length] = new Block(
      name,
      // TO_DO: fill could defaultly adjust blocks to fit full grid
      [x + (pos[0] & 0), y + (pos[1] & 0), z + (pos[2] & 0)],
      /** @type {Rotation} */
      (one.rotation.concat([])),
      Logic.addLogic(
        name,
        {
          color: properties.color,
          customParameter: properties.customParameter,
          weldGroup: properties.weldGroup
        },
        ship.prop && ship.prop.nodeList || [],
        ship.blocks
      )
    );
  }
  ship.removeRect(x1 = x, y1 = y, z1 = z, x0, y0, z0);
  /** axis += 2 spacing is used temporarily
   * @TO_DO make block collisions blocks are being placed
   * maybe some kind of table for axis x, y, z, block index */
  for (x = x1; x <= x0; x += 2)
    for (y = y0; y >= y1; y -= 2)
      for (z = z1; z <= z0; z += 2)
        blocks.push(pushBlock(this));
  return blocks;
};
/**
 * @this {Ship} @param {number} x @param {number} y @param {number} z */
Ship.prototype.paste = function (x, y, z) {
  var selected = this.selection;
  /** @type {(Logic<any>|undefined)[]} */
  var logics = ship.prop && ship.prop.nodeList || [],
    /** @type {(Logic<any>|undefined)[]} */
    oldLogics = this.prop &&
      this.prop.nodeList || [],
    /** @type {number[]} mapping new output nodes indexes by old ones */
    outputs = [],
    /** @type {number[]} later used to assign each to output */
    inputs = [];
  for (var i = selected.length, l = 1; i-- > 0;) {
    var pos = selected[i].position, rot = selected[i].rotation;
    var block = new Block(
      selected[i].internalName,
      [pos[0] + x, pos[1] + y, pos[2] + z],
      [rot[0], rot[1], rot[2]],
      JSON.parse(JSON.stringify(selected[i].properties))
    ), logicDef = Logic.VALUE[Block.ID[block.internalName]];
    if (logicDef) {
      /** @type {number[]} nodeIndex(es) */
      var ni = [], property = block.properties;
      property.nodeIndex instanceof Array || (property.nodeIndex = []);
      // backwards iterating >:D (evil laugh)
      for (var j = logicDef.length; j-- > 0;) {
        while (logics[l])
          l++;
        /** @type {Logic<any>|safe} */
        var newNode = logics[l] = new Logic(logicDef[j].type, 0, 0),
          idx = (selected[i].properties.nodeIndex || [])[j];
        newNode.owner = block;
        /** @type {Logic<any>|safe} node from nodeList of selection */
        var oldNode = oldLogics[idx] || {};
        if (logicDef[j].type > 1) {
          // only add nodeIndex references for actual output
          (oldNode.pairs instanceof Array ?
            outputs :
            [])[idx] = ni[j] = l;
          continue;
        }
        if (typeof oldNode.pairs != "number")
          return console.error("Not old Logic input node:", oldNode);
        // old output node index is kept
        newNode.pairs = oldNode.pairs;
        inputs.push(ni[j] = l);
      }
      property.nodeIndex = ni;
    }
    this.blocks.push(block);
  }
  for (i = inputs.length; i-- > 0;) {
    newNode = logics[inputs[i]] || {};
    if (typeof newNode.pairs != "number")
      return console.error("Not Logic input node:", newNode);
    // restoring reference to new logic output node
    var outIdx = outputs[newNode.pairs];
    if (outIdx > 0) {
      // restoring the new logic output node
      var outNode = logics[outIdx];
      if (outNode && outNode.pairs instanceof Array) {
        newNode.pairs = outIdx;
        outNode.pairs.push(inputs[i]);
      } else
        console.error("Missing new logic output node at: " + outIdx);
    } else if (
      (outNode = logics[newNode.pairs]) && outNode.pairs instanceof Array
    ) {
      newNode.pairs = newNode.pairs;
      outNode.pairs.push(inputs[i]);
    } else
      newNode.pairs = -1;
  };
};
Ship.prototype.mirror2d = (
  /**
   * @overload @returns {void}
   * @overload @param {number} x0 @param {number} x1 @param {number} y0
   * @param {number} y1 @param {number} z0 @param {number} z1
   * @returns {void} @this {Ship}
   * @param {number} [x0] @param {number} [x1] @param {number} [y0]
   * @param {number} [y1] @param {number} [z0] @param {number} [z1] */
  function (x0, y0, z0, x1, y1, z1) {
    /** @param {Block} block @param {XYZPosition} pos */
    function pushBlock(block, pos) {
      var r = block.rotation[2], id = Block.ID[block.internalName];
      var size = Block.Size.VALUE[id];
      if (r & 1) {
        pos[1] = size ?
          // (is tiny block ? 1 : 0) -...
          ((size.w | size.h) >> 4 & 1) - pos[1] :
          -pos[1];
        // ...&& (is tiny block) ?
        pos[2] += size && ((size.w | size.h) & 16) ?
          // (has size of tiny thruster ? leave it alone : [0, 1, 2, -1][r]) :
          (size.w & 16 ? 0 : (r + 1) % 4 - 1) :
          size ?
            // move bigger blocks to keep position of their center
            r > 1 ? -(size.w -32 >> 4) : (size.w - 32 >> 4) :
            0;
        // 180deg turn
        block.rotation[2] =
          /** @type {0|1|2|3} */
          (4 - r);
      } else
        pos[1] = size ?
          (r ?
            (size.w - 32 >> 4) + ((size.w | size.h) >> 3 & 2) :
            -(size.w - 32 >> 4)) - pos[1] :
          -pos[1];
      // Wedges and Smoooowth Couorners
      if (Block.isFlippable(id))
        block.rotation[1] = !block.rotation[1];
    }
    var lx = x0 || 0, ly = y0 || 0, lz = z0 || 0, hx = 0, hy = 0, hz = 0;
    /** @type {XYZPosition} */
    var pos, all = this.blocks;
    if (typeof x1 == "number") {
      y1 = y1 || 0;
      z1 = z1 || 0;
      x1 > (x0 || 0) ? hx = x1 : lx = x1;
      y1 > (y0 || 0) ? hy = y1 : ly = y1;
      z1 > (z0 || 0) ? hz = z1 : lz = z1;
      for (var i = 0; i < all.length; i++) {
        pos = all[i].position;
        // selection is inverted TROLOLOOLOOLLOOLOLOLOOLOLOLO LOLOLOLOLOLOLOL
        if (pos[0] < lx || pos[0] > hx || pos[1] < ly || pos[1] > hy ||
          pos[2] < lz || pos[2] > hz)
          pushBlock(all[i], pos);
      }
    } else {
      for (var i = 0; i < all.length; i++) {
        pos = all[i].position;
        pushBlock(all[i], pos);
      }
    }
  }
);
/** ignores __NULL__ blocks if nonull is true, requires position relative
 * to blocks instead of raw interaction position on the canvas
 * @this {{blocks:ShipBlock[]}} @param {number} x @param {number} y
 * @param {boolean} [nonull=true] @returns null if nothing found */
Ship.prototype.blockAtPonit2d = function (x, y, nonull) {
  if (nonull === UDF)
    nonull = true;
  var regExp = /^__(NULL|unknown)__$/;
  for (var all = this.blocks, i = all.length; i-- > 0;) {
    if (nonull && regExp.test(all[i].internalName))
      continue;
    var rect = Block.Size.highlightBlock(all[i], i);
    var rx = rect.x, ry = rect.y;
    if (-x < rx || y < ry || -x > rx + rect.w || y > ry + rect.h)
      continue;
    return rect;
  }
  return null;
};
/** used to revert position adjustment from vehicles 'infected' by it:
@see https://github.com/KaaBEL/.d1r.dbv/commit/0b8156e1553#diff-fa9a713c17c6853
 * commit/0b8156e155383059cf1aeeb4a9978183c92b92f8#diff-fa9a713c17c685348118b8d29bd55f10491e651ccafaf45d1044ed01ffe6e80bL1414
 * WARNING because of significant version it doesn't autodetect @this {Ship}
 * @param {boolean} [fixSlab] if true it also fixes wrong Slab size */
Ship.prototype.fixPositionAdjustment = function (fixSlab) {
  var slabsFix = fixSlab ? Block.Size.VALUE[696] : null;
  console.log(this.name + ".PositionAdjustment(" + fixSlab + ")");
  if (this.getMode().mode !== "Ship")
    console.warn("Fixing ship in not default Ship.Mode!");
  for (var i = 0; i < this.blocks.length; i++) {
    var block = this.blocks[i], rot = block.rotation[2];
    var id = Block.ID[block.internalName], size = Block.Size.VALUE[id];
    // v.0.2.38 range of unaffected blocks + special case slabs
    if (id < 690 || id > 853 || size === slabsFix)
      continue;
    if (size && ((size.w | size.h) & 16)) {
      rot > 1 ? block.position[2] -= 1 : 0;
      (rot + 1 & 3) > 1 ? block.position[1] -= 1 : 0;
    }
  }
};
/** allows using position adjustment for certain operations such as,
 * DR base64 keys prototype @param {(ship:Ship)=>void} operation
 * @this {Ship} method does not track updates of ship made by operation */
Ship.prototype.withPositionAdjustment = function (operation) {
  var l = 0, adjusted = [], adjustment = [], block = this.blocks[0];
  for (var i = 0, n = 0; i < this.blocks.length; i++) {
    var block = adjusted[l] = this.blocks[i],
      rot = block.rotation[2],
      size = Block.Size.VALUE[Block.ID[block.internalName]];
    if (size && ((size.w | size.h) & 16)) {
      (rot + 1 & 3) > 1 ? block.position[1] += n = 1 : n = 0;
      rot > 1 ? block.position[2] += (n |= 2) >>> 1 : 0;
      adjustment[l++] = n;
    }
  }
  operation(this);
  for (i = adjusted.length; i-- > 0;) {
    adjusted[i].position[1] -= adjustment[i] & 1;
    adjusted[i].position[2] -= adjustment[i] >>> 1;
  }
};
Ship.prototype.fixVersion_1_3 = function () {
  var gv = this.gameVersion;
  if (!(gv instanceof Array))
    return;
  if (gv[0] === 1 ? gv.length > 1 && gv[1] > 3 : gv[0] > 1)
    return;
  var blocks = this.blocks, i = blocks.length;
  if (gv.length < 3 || (gv[0] && gv[1] === 3)) {
    while (i-- > 0)
      if (blocks[i].properties.color === "Purple")
        blocks[i].properties.color = "Magneta";
  } else
    while (i-- > 0) {
      if (blocks[i].properties.color === "Purple")
        blocks[i].properties.color = "Magneta";
      if (blocks[i].internalName === "Hinge") {
        var cP = blocks[i].properties.customParameter || [];
        cP[2] = cP[1];
        cP[1] = 1;
      }
    }
  this.gameVersion = [];
};
/**
 * @param {number} x @param {number} y @param {number} z
 * @param {ShipBlock|number} refBlock template for the new one */
Ship.prototype.placeBlock = function placeBlock(x, y, z, refBlock) {
  // improved old_UI from editor.js
  var ref = typeof refBlock == "number" ?
    Block.arrayFromObjects({n: Block.NAME[refBlock], p: [0, 0]})[0] :
    /** @type {ShipBlock} */
    (JSON.parse(JSON.stringify(refBlock)));
  delete ref.properties.nodeIndex;
  var logics = this.prop && this.prop.nodeList || [];
  var block = new Block(
    ref.internalName,
    [x, y, z],
    /** @type {Rotation} */
    (ref.rotation.slice()),
    Block.Properties.addProperty(ref.internalName, Logic.addLogic(
      ref.internalName,
      ref.properties,
      logics,
      this.blocks
    ))
  );
  if (logics.length)
    (this.prop || (this.prop = {})).nodeList = logics;
  (block.properties.nodeIndex || []).forEach(function (e) {
    var node = logics[e];
    node ? node.owner = block : console.error("no node in temp code");
  });
  this.blocks.push(this.getMode().mode === "Logic" ?
    // block added to ship.blocks is LogicBlock for Logic editing mode
    new LogicBlock(block, -1, logics) :
    block);
  return block;
};
/** replaces block on given index with last block and cuts off
 * last item of blocks array @this {Ship} @param {number[]} ids */
Ship.prototype.removeBlocks = function removeBlocks(ids) {
  var logics = this.prop && this.prop.nodeList || [];
  // https://www.youtube.com/watch?v=14jlIxVrcvo
  // &lc=UgzUpAoGmpxuPXHmFZ54AaABAg.9eJVIExWl_q9eLBZH5o9Co
  for (var i = ids.sort(function (a, b) {
    return a - b;
  }).length, blocks = this.blocks; i-- > 0;) {
    Logic.removeLogic(blocks[ids[i]], logics);
    blocks[ids[i]] = Array.last(blocks);
    blocks.length--;
  }
  // (v.0.2.1) is JSON.parse(JSON.stringify(ids)) necessary here?
};
/** @see {Tool.list} */
/**
 * @this {Ship} @param {number} x0 @param {number} y0
 * @param {number} x1 @param {number} y1
 * @param {boolean} [loose] true = select any block colliding within area
 * @param {boolean} [deselect] true = deselect instead of selecting */
Ship.prototype.selectArea2d = function selectArea2d(x0, y0, x1, y1,
  loose, deselect) {
  var l = this.blocks.length, index = 0;
  var right = Math.max(x0, x1), left = Math.min(x0, x1);
  var bottom = Math.max(y0, y1), top = Math.min(y0, y1);
  if (!loose)
    for (; l-- > 0;) {
      var rect = Block.Size.highlightBlock(this.blocks[l]),
        leftRight = rect.x > left && rect.x + rect.w < right,
        topBottom = rect.y > top && rect.y + rect.h < bottom;
      if (leftRight && topBottom) {
        index = this.selection.indexOf(this.blocks[l]);
        deselect ?
          index > -1 && this.selection.splice(index, 1) :
          index < 0 && this.selection.push(this.blocks[l]);
      }
    }
  else
    for (; l-- > 0;) {
      rect = Block.Size.highlightBlock(this.blocks[l]);
      leftRight = rect.x + rect.w > left && rect.x < right;
      topBottom = rect.y + rect.h > top && rect.y < bottom;
      if (leftRight && topBottom) {
        index = this.selection.indexOf(this.blocks[l]);
        deselect ?
          index > -1 && this.selection.splice(index, 1) :
          index < 0 && this.selection.push(this.blocks[l]);
      }
    }
};
/** @param {boolean} [noHistory=false] */
Ship.prototype.toJSON = function (noHistory) {
  /** @param {ShipProperties["nodeList"]} logics */
  function parseNodeConnections(logics) {
    if (!logics)
      return [];
    for (var i = logics.length, parsed = []; i-- > 0;) {
      var node = logics[i], n = node ? node.pairs : [];
      typeof n == "number" && logics[n] && parsed.push([i, n]);
    }
    return parsed;
  };
  return {
    name: this.name,
    gameVersion: this.gameVersion,
    dateTime: this.dateTime,
    blocks: this.blocks.map(function (e) {
      var r = e.rotation;
      return e instanceof Block ? {
        internalName: e.internalName,
        position: e.position,
        rotation: B64Key.gBlockRotation(r[2] | +r[1] << 2 | r[0] << 3),
        properties: e.properties
      } : {
        internalName: e.internalName,
        position: e.position,
        rotation: B64Key.gBlockRotation(r[2] | +r[1] << 2 | r[0] << 3),
        properties: e.properties,
        logicPosition: e.logicPosition,
        logicBlockIndex: e.logicBlockIndex
      };
    }),
    prop: function (prop) {
      var obj = {};
      for (var p in prop)
        if (OP.call(prop, p))
          p === "nodeList" ?
            obj.nodeConnections = parseNodeConnections(prop[p]) :
            obj[p] = prop[p];
      return obj;
    } (this.prop),
    history: noHistory ? [] : this.history,
    /** to track Droneboi Vehicles editor version in its JSON savefiles
     * @type {number} v.0.2.39 D: NOOOOO! THISHIT WAS MISSING ALL ALONG */
    significantVersion: Ship.VERSION
  };
};
/** @type {Ship[]} */
Ship.blueprints = [];
/** @type {string[]} */
Ship.blueprintNames = [];
// (v.0.2.8) major refactor after limiting use of type any
/** @readonly @param {safe} object @see {Block.arrayFromObjects} */
Ship.fromObject = function fromObject(object) {
  // #mslogics is it even viable to use dbve temp logics format with MS?
  var spaceship = "UncompressedParts" in object || "Parts" in object ||
    "CompressedParts" in object ? Ship.fromMSObject(object) : OC();
  var o = {
    name: object.name || object.n || spaceship.name,
    ver: object.gameVersion || object.version || object.gv,
    time: object.dateTime || object.time || object.dt,
    blocks: object.blocks || object.p || object.b,
    props: object.properties || object.prop,
    add: object.ls || object.nc || object.ci ? {
      size: object.ls,
      logic: object.nc,
      inputs: object.ci
    } : null
  };
  if (spaceship.blocks instanceof Array) {
    if (o.blocks instanceof Array)
      for (var i = 0; i < o.blocks.length; i++)
        spaceship.blocks.push(o.blocks[i]);
    o.blocks = spaceship.blocks;
  }
  var name = typeof o.name === "string" ? o.name : "[unnamed]",
    ver = (typeof o.ver === "string" ?
      o.ver.replace(/ ,/g, ".").split(".") :
      o.ver instanceof Array ?
        o.ver :
        []).map(Number),
    time = typeof o.time == "string" ? o.time : Ship.dateTime(),
    /** @type {safe|null} */
    props = typeof o.props == "object" ? o.props : null,
    /** @type {Logic<any>[]&{nc:any}} */
    logics = function () {
      /** @type {any} */
      var arr = [], temporary = (props || {}).nodeList;
      /** @type {unknown[]} */
      var logics = temporary instanceof Array ? temporary : [];
      arr.nc = o.add && o.add.logic || (temporary instanceof Array ?
        logics.map(function (e, i) {
          /** @type {{pairs?:unknown}} */
          var node = typeof e == "object" && e || {}, n = node.pairs;
          return !!(typeof n == "number" && logics[n]) && [i, n] || null;
        }) :
        props && props.nodeConnections || []);
      return arr;
    }(),
    blocks = o.blocks instanceof Array ?
      Block.arrayFromObjects(o.blocks, logics, +("p" in object)) :
      Block.generateArray(("" + o.blocks).toUpperCase() ===
        "PAZIK" ? -7 : -69, logics);
  // v.0.2.34 copy properties decoded from MS object before logic connections
  if (spaceship.prop) {
    props = props || OC();
    for (var p in spaceship.prop)
      props[p] = spaceship.prop[p];
  }
  delete logics.nc;
  // v.0.2.34 TODO:isn't this duplicate of reassemble from arrayFromObjects?
  Logic.reassemble(blocks, logics);
  if (o.add) {
    // (v.0.1.68.K1) added fallbacks for launchpadSize and customInputs, not
    // nodeConnections since prsed nodeList is used for "ni" in DBV file
    (props = props || OC()).launchpadSize = o.add.size || 0;
    for (i = Ship.Grid.VALUE.length; i-- > 56;) {
      var grid = Ship.Grid.VALUE[i];
      if (grid && grid.dbvIndex === props.launchpadSize)
        props.gridSize = grid;
    }
    props.nodeConnections = o.add.logic;
    props.customInputs = o.add.inputs || [];
  }
  if (logics.length)
    (props = props || OC()).nodeList = logics;
  // reassamble different from Logic.reassemble
  props = Ship.CustomInput.reassemble(blocks, props);
  return new Ship(name, ver, time, blocks, props);
};
/** @readonly @param {Ship} ship */
Ship.toDBV = function toDBV(ship) {
  if (ship.getMode().mode !== "Ship")
    console.warn("Converting Ship that isn't Ship.Mode \"Ship\".");
  var blocks = [];
  for (var i = 0, e = ship.blocks[0]; i < ship.blocks.length; i++) {
    e = ship.blocks[i];
    var size = Block.Size.VALUE[Block.ID[e.internalName]];
    /__placeholder\d+__/.test(e.internalName) || size && blocks.push({
      n: e.internalName,
      p: [Math.floor(e.position[1]) / 2, Math.floor(e.position[2]) / 2],
      r: Math.floor(e.rotation[2] * 90),
      f: e.rotation[1],
      s: e.properties.color,
      c: e.properties.customParameter || [],
      ni: e.properties.nodeIndex || [],
      wg: e.properties.weldGroup || 0
    });
  }
  /** @type {{Item1:number,Item2:number}[]} */
  var connections = [], custominps = [], shipProp = ship.prop || {};
  var logics = shipProp.nodeList instanceof Array ?
    shipProp.nodeList :
    [];
  for (i = logics.length; i-- > 0;) {
    /** @type {Logic<any>|{pairs:[]}} */
    var node = logics[i] || {pairs: []}, n = node.pairs;
    typeof n == "number" && logics[n] &&
      connections.push({
        // node identifier, input type
        Item1: i,
        // referenced node
        Item2: n
      });
  }
  var inputs = shipProp.customInputs instanceof Array ?
    shipProp.customInputs :
    [];
  for (i = 0; i < inputs.length; i++) {
    /** @type {Ship.CustomInput|safe} */
    var custom = inputs[i] || {}, s = custom.name,
      s = custom.name,
      t = custom.type;
    (t === 0 || t === 1 || t === -1) && typeof s == "string" &&
      custominps.push({n: s, t: t === -1 ? 0 : t});
  }
  return {
    n: ship.name,
    gv: ship.gameVersion.join("."),
    dt: ship.dateTime,
    ls: shipProp.gridSize && shipProp.gridSize.dbvIndex ||
      shipProp.launchpadSize || 0,
    b: blocks,
    nc: connections || shipProp.nodeConnections,
    ci: custominps || [],
    significantVersion: Ship.VERSION
  };
};
/** @readonly @param {string} key reads Droneboi bas64 keys */
Ship.fromDBKey = function (key) {
  var blocks = [], arr = Array.last(key.split("|")).split(":");
  for (var i = arr.length - 1, logics = []; i-- > 0;) {
    var o = arr[i].split(";"), name = Block.db1ToDb3[o[0]] || o[0];
    // o[1] position, used below to replace contents of array o
    var rot = +(o[2] + "").replace(",", ".") / 90 || 0 & 3;
    // o[4] controll groups not used
    var ctrl = [+o[3] || 0],
      color = +o[5] === +o[5] ?
        Color.db1ToDb3[+o[5]] :
        Color.getDefault(name) || "White",
    // o[6] [Use rotation, Up, Down, Left, Right]
      flip = !!+o[7];
    o = (o[1] || "").split("~");
    var x = +(o[0] || "").replace(",", ".") * 2 || 0,
      y = +(o[1] || "").replace(",", ".") * 2 || 0;
    blocks[i] = new Block(name, [0, x, y], [
        0,
        flip,
        /** @type {0|1|2|3} */
        (rot & 3)
      ], Logic.addLogic(name, {
          customParameter: [ctrl],
          color: color
        }, logics, blocks));
  }
  var obj = {nodeList: logics};
  return new Ship("[unnamed]", [],
    Ship.dateTime(1714557750), blocks, obj);
};
/** @param {Ship} ship */
Ship.toMSSSS = function (ship) {
  /** @param {(number[]|undefined)[]} inputs  */
  function buildInputs(inputs) {
    for (var i = inputs.length, li = "", inp; i-- > 0; li = "," + li)
      if ((inp = inputs[i]) && +inp[0] !== -1 && +inp[1] !== -1)
        li = +inp[0] + "~" + +inp[1] + li;
    return li === ",,,," ? "" : li.slice(1);
  }
  // v.0.2.39 the decalayers in new version are not numbered in name
  // but have "layer" key with int value, 0: non-deco, 1...3: which layer
  /** @param {string} name @param {BlockProps} prop */
  function buildName(name, prop) {
    name = name === "__unknown__" && "invalidName" in prop ?
      "" + prop.invalidName : name;
    if (name.slice(0, 9) === "Decolayer") {
      var layer = Number(prop.layer);
      if (layer > 1 && name[9] !== ("" + layer))
        return name.slice(0, 9) + layer + name.slice(9);
    }
    return name;
  }
  var selection = ship.selection, warn = Block.creator.msWarns;
  ship.selection = ship.blocks.slice();
  Edit.Primitive.rotate(ship, 2);
  var arrNum = [0, 0, 0, 0], arrSp = [0, 0, 0, ""], mssss = {
    Name: ship.name,
    // New versions of MS0.11 and later disallow loadoing clipped ships
    Parts: ship.blocks.map(function (block) {
      var prop = block.properties, name = block.internalName;
      var id = Block.ID[name], s = "", ag = "";
      // v.0.2.39 dumbness majesty KaaBEL used crossversion compatible
      // OldID 403... wait 403??!! There isn't even that many blocks in MS,
      // now uses ids only for blocks in range of MS OldIDs
      if (id in Block.OLD && id > 1279 && id < 1345)
        return "{\"ID\":" + (id - 1280) + ",\"X\":" +
          block.position[1] + ",\"Y\":" + block.position[2] +
          ",\"Rotation\":" + (block.rotation[2] * 90) +
          ",\"MirHor\":" + (block.rotation[1] ? -1 : 1) +
          ",\"MirVert\":1}";
      // DBVE ID range for MS blocks, (MS part OldIDs are shifted by +1280)
      if (id > 1279 && id < 2048) {
        var group = prop.connectionGroup, weld = prop.weldGroup;
        var isLegacy = id < 1345 ||
          [212, 242, 312, 338, 403].indexOf(id - 1280) !== -1;
        s += group !== UDF ? group : weld !== UDF ? 1 << weld : 1;
        if (prop.controls && (prop.controls[0] || prop.controls[1] ||
            // v.0.2.39 MS v.0.10.0.0 requires this to be present)
            prop.controls[2] || prop.controls[3]) || isLegacy)
          s += "|" + arrNum.map(function (e, i) {
            return prop.controls && prop.controls[i] || e;
          }).join(",");
        if (prop.defaultEnabled || prop.nonInteractable ||
            prop.settings &&
            (prop.settings[1] || prop.settings[2] || prop.settings[3]))
          s += "|" + arrSp.map(function (e, i) {
            return i ? prop.settings && prop.settings[i] || e : 
              // WARNING: properties.settings[0] is ignored
              (+!!prop.defaultEnabled | +!!prop.nonInteractable << 2) ||
                // v.0.2.39 MS v.0.10.0.0 configs do not work otherwise,
                // but 2 is proper value for false def.Enabled, nonTnteract.
                isLegacy ? 0 : 2;
          }).join("|");
        if (prop.actionGroups)
          for (var n = prop.actionGroups, i = -1; ++i < 10; n >>= 2)
            n & 3 ? ag = (ag && ag + ",") + i + "-" + (n & 3) : 0;
        s += (ag && "|" + ag);
        // TODO: somehow extract logic nodes from Ship instead of this:
        if (prop.logicInputs instanceof Array)
          s += "|" + buildInputs(prop.logicInputs);
        if (prop.color || "invalidColor" in prop && prop.layer !== 0)
          warn && warn-- &&
            console.warn("For MS1, only Decolayers can have color");
      } else if (prop.color) {
        var colorId = Color.NOW[prop.color] || Color.ID[prop.color];
        s += "c" + (colorId === UDF ? -1 : colorId - 128);
      } else
        s += "invalidColor" in prop ? "c" + prop.invalidColor : "c-1";
      return buildName(name, prop) + "|" +
        block.position[1] + "," + block.position[2] + "|" +
        (block.rotation[2] * 90) + "," + (block.rotation[1] ? -1 : 1) +
        ",1|" + s + ";";
    }).concat([
      "DecoLayer3_Half1|1,999|" +
      version_code_js.replace(/^v[^\d]*(\d+(?:\.\d+)+).*$/, function (m, g1) {
        return (g1 + ".0.0").split(".").slice(0, 3).join(",");
      }) + "|c" + Ship.VERSION +
      "|\"significantVersion\":" + Ship.VERSION + ";"
    ]),
    UncompressedParts: [],
    BuildCost: [],
    FuelCost: [],
    SizeX: 0,
    SizeY: 0,
  };
  Edit.Primitive.rotate(ship, 2);
  ship.selection = selection;
  return mssss;
};
/** @param {safe} o @see {Block.arrayFromObjects} _3h */
Ship.fromMSObject = function (o) {
  var singleWarn = 1, inputNames = {gyro1: 0, gyro2: 1, generator: 0,
    control: 2, scope1: 0, scope2: 1, scope3: 2, beacon: 0, engine: 0,
    solarPanel: 0, shield: 0, activate: 0, weapon: 0, piston1: 0,
    piston2: 1, rotor1: 0, rotor2: 1, transfer: 0, void: 0, display: 0,
    magnet: 0, dockport: 1, source: 0, msp: 0, converter: 0};
  /** v.0.2.39 MS version 0.10.0.0 didn't have connectionGroup, all were 0.
   * `1 = NOT_REFUTED, 2 = CERTAINLY_IS` */
  var is0_10_0_0 = 1, properties = OC(), configNames = {
    scopeSpeed: 1, scopeRange: 2, engineThrust: 1, targetRes: 3,
    containerRes: 3, flip: 1, selectedShip: 3, magnetForce: 1,
    magnetRadius: 2, rotorSpeed: 1, maxAngle1: 2, maxAngle2: 3,
    convMode: 1, invert: 2, torque: 1, controlPriority: 2};
  /** @type {{[key:string]:(v:unknown,controls:any[],config:any[])=>void}} */
  var specialCases = {targetAngle1: function (value, _c, config) {
    config[3] = value + ":" + (("" + config[3]).split(":")[1] || "0");
  }, targetAngle2: function (value, _c, config) {
    config[3] = (("" + config[3]).split(":")[1] || "0") + ":" + value;
  }};
  /** @param {unknown} color @param {number} [n] */
  function handleColor(color, n) {
    properties.color = ("" + color) in Color.ID ?
      color :
      !isNaN(n = Number(color) + 128) && Color.NAME[n] || function (x) {
          return null;
        }(properties.invalidColor = color);
  }
  /** @param {number} id */
  function handleDefaultUnset(id) {
    var propsDef = Block.Properties.VALUE[id] || [];
    for (var i = propsDef.length; i-- > 0;) {
      var item = propsDef[i];
      if (item instanceof Block.Properties.CheckBox)
        if (item.name === "Default enabled")
          return item.default;
    }
    return false;
  }
  /** @param {unknown} raw */
  function decodeRaw(raw) {
    if (typeof raw != "string") {
      singleWarn && singleWarn-- &&
        console.warn("MSSSS ship.Parts[x] isn't string");
      return new Block("__unknown__", [0, 0, 0], [0, !1, 0]);
    }
    if (raw[0] !== "{" || raw.slice(-1)[0] !== "}") {
      var part = raw.split("|"), rot = part[2].split(",");
      part[part.length - 1] = part[part.length - 1].split(";")[0];
      /** @type {number|undefined} */
      var id = Block.ID[part[0]], prop = properties = OC();
      if (typeof id != "number") {
        id = part[0] in Block.NAME ? +part[0] : Block.ID["__unknown__"];
        prop.invalidName = part[0];
        part[0] = Block.NAME[id];
      } else if (part[0] in Block.OLD)
        is0_10_0_0 |= 2;
      /** @type {Rotation} */
      var r = [0, +rot[1] < 0, 0], pos = part[1].split(",");
      if (+rot[2] < 0)
        r[1] = !r[1];
      r[2] =
        /** @type {0|1|2|3} */
        (+rot[0] / 90 + +(+rot[2] < 0) * 2 + 4.5 & 3);
      // v.0.2.37 decoding according to \Scripts\Utilites\Utilites.cs:760
      if ((part[3] || "")[0] === 'c') {
        is0_10_0_0 &= 2;
        handleColor(part[3].slice(1));
        if (/"significantVersion":/.test(part[4]))
          prop.significantVersion = /-?(?:\d*.)?\d+$/.exec(part[4]);
      } else if (prop.connectionGroup = +part[3])
        is0_10_0_0 &= 2;
      /** @type {(number|string|undefined)[]} */
      var settings = [], indentified = true, index = 4, stopped = 0;
      if (/,/.test(part[index]))
        prop.controls = part[index++].split(",").map(Number);
      for (var i = 3, number; i-- > 0; settings[i] = +number)
        if (!(number = part[index + i]) || isNaN(+number))
          indentified = false;
      if (indentified) {
        index += 4;
        (prop.settings = settings).push("" + part[index - 1]);
        number = Number(settings[0]);
        // v.0.2.37 (in MS v.0.11+ it is: defEn. = n & 1, nonInt. = n & 4)
        // 0 - created before 0.9, 1 - enabled by default, 2 - disabled
        // by default, 4 - interaction disabled (always 0 by default)
        prop.defaultEnabled = settings[0] === 0 ?
          handleDefaultUnset(id) :
          !!(number & 1);
        prop.nonInteractable = !!(number & 4);
      }
      if (/\d-/.test(part[stopped = index]) && !/~/.test(part[index]))
        part[index++].split(",").forEach(function (e) {
          var ag = e.split("-"), n = (+ag[1] & 3) << +ag[0] * 2;
          prop.actionGroups = n | +(prop.actionGroups || 0);
        });
      if (/~/.test(part[index]))
        prop.logicInputs = part[index++].split(",").map(function (e) {
          var vec2 = e.split("~");
          return e ? [+vec2[0], +vec2[1]] : UDF;
        });
      if (index !== stopped)
        is0_10_0_0 &= 2;
      // TODO: aplly LogicInputs as Ship Logic nodes
      return new Block(part[0], [0, +pos[0], +pos[1]], r, prop);
    }
    is0_10_0_0 &= 2;
    try {
      var result = JSON.parse(raw),
        /** @type {safe} */
        obj = result instanceof Object ? result : {};
    } catch (e) {
      console.error("parsing a MSSSS object ship.Parts[x]:" + raw, e);
      obj = {};
    }
    return decodePart(obj);
  }
  /** @param {string} key @param {(number[]|undefined)[]} logicInputs */
  function handleNewLogic(key, logicInputs) {
    /** @TODO ts-expect-error disabling processing logics to MS bug */
    return false;
    var p = key.slice(0, -7);
    if (p.slice(-7) !== "_@logic" && !(p in inputNames))
      return false;
    var value = properties[key],
      vec2 = value ? (";" + value).split(";") : [];
    if (!isNaN(+vec2[0] + +vec2[1]) && +vec2[0] !== -1 && +vec2[1])
      logicInputs[inputNames[p]] = [+vec2[0], +vec2[1]];
    return true;
  }
  var warn = Block.creator.msWarns, propertyNames = new RegExp("^(ID|x|y|X|Y\
|rotation|flip|color|actionGroups|connectionGroup|defaultEnabled|layer|nonIn\
teractable|ComponentSettings|Rotation|rotFlip|MirVert|MirHor)$");
  // what about putting this to Block NS, when it will be utilized why not?
  /** @param {safe} obj @param {boolean} [adjust] 0.11 positions */
  function decodePart(obj, adjust) {
    for (var p in obj)
      if (warn && !propertyNames.test(p) && warn--)
        console.warn("Unknown part property: " + JSON.stringify(p));
    var name = typeof obj.ID == "number" ?
        Block.NAME[obj.ID + 1280] :
        ("" + obj.ID) in Block.ID ? "" + obj.ID : "__unknown__",
      /** @type {XYZPosition} */ 
      position = [0, +(obj.X || obj.x || 0), +(obj.Y || obj.y ||0)],
      rotFlipVer = +(obj.MirVert || 0) < 0,
      rotIndex =
        /** @type {0|1|2|3} */
        (typeof obj.rotation == "number" ?
          obj.rotation & 3 :
          +(obj.Rotation || 0) / 90 + +rotFlipVer * 2 + 4.5 & 3),
      rotFlip = typeof obj.flip == "boolean" ?
        obj.flip :
        +(obj.MirHor || 0) < 0 ? !rotFlipVer : rotFlipVer,
      /** @type {Rotation} */
      rotation = [0, rotFlip, rotIndex],
      /** @type {safe|undefined} */
      optional,
      settings = obj.ComponentSettings;
    properties = (typeof settings == "function" ||
      typeof settings == "object") && settings || {};
    // v.0.2.44 when decolayers collide due to missing size for position
    // adjust, the new versions won't load such ships
    if (adjust) {
      var size = Block.Size.VALUE[Block.ID[name]], rot = rotation[2];
      if (size) {
        rot & 1 ? position[1] += size.t / 2 : position[2] += size.t / 2;
        rot & 1 ? position[2] += size.l / 2 : position[1] += size.l / 2;
      }
    }
    // v.0.2.37 options for decoding Uncprs parts proof of concept
    // var isUncompressed = false;
    // if (obj.ActionGroups instanceof Array) {
    //   ...;
    //   isUncompressed = true;
    // }
    // for (var i = 4; i-- > 1;)
    //   if (("Control/LogicInput" + i) in obj)
    //     ...;
    if ("ComponentSettings" in obj) {
      var controls = [], logicInputs = [], config = [];
      for (p in properties)
        if (p in configNames) {
          var index = configNames[p];
          config[index] = (index < 3 ? Number : String)(properties[p]);
        } else if (p in inputNames)
          controls[inputNames[p]] = Number(properties[p]);
        else if (p in specialCases)
          specialCases[p](properties[p], controls, config);
        else if (!handleNewLogic(p, logicInputs) && warn && warn--)
          console.warn("Unknown ComponentSetting: " + JSON.stringify(
            p) + " on block: " + JSON.stringify(obj.ID));
      /** @see {MsBlockProps} */
      config.length && (properties.settings = config);
      controls.length && (properties.controls = controls);
      logicInputs.length && (properties.logicInputs = logicInputs);
      properties.actionGroups = obj.actionGroups;
      properties.connectionGroup = obj.connectionGroup;
      properties.defaultEnabled = obj.defaultEnabled;
      properties.layer = obj.layer;
      properties.nonInteractable = obj.nonInteractable;
    }
    if (name === "__unknown__") {
      (optional = properties).invalidName = obj.ID;
      if (adjust && ("" + obj.ID).slice(0, 9) === "Decolayer" &&
        "layer" in properties)
    /** @TODO @ts-expect-error I couldn't possibly do more of a workaround */
        return allParts.pop() || new Block("", [0, 0, 0], [0, !0, 0]);
    }
    "color" in obj ? handleColor(obj.color) : "color" in properties &&
        handleColor(properties.color);
    return "ComponentSettings" in obj ?
      new Block(name, position, rotation, properties) :
      new Block(name, position, rotation, optional);
  }
  var name = typeof o.Name == "string" ? o.Name : "Modular Spaceship",
    /** @type {Block[]} */
    allParts = o.Parts instanceof Array ? o.Parts.map(decodeRaw) : [],
    moreParts = o.UncompressedParts,
    /** @type {{p:XYZPosition,r:Rotation}} */
    refs = {p: [0, 0, 0], r: [0, !1, 0]};
  // v.0.2.37 reading more widely compatible DBVE significantVersion
  if (allParts.length)
    Array.last(allParts).properties.significantVersion instanceof
      RegExp && allParts.length--;
  if (is0_10_0_0 & 1)
    allParts.map(function (block) {
      block.properties.connectionGroup = 1;
    });
  else if (is0_10_0_0 & 2)
    console.warn("detected historical parts in otherwise > 0.10.3?");
  if (moreParts instanceof Array)
    moreParts.forEach(function (item) {
      try {
        allParts.push(decodePart(item instanceof Object ? item :
          JSON.parse(item)));
      } catch (err) {
        var prop = {error: err, originalData: item};
        allParts.push(new Block("__unknown__", refs.p, refs.r, prop));
      }
    });
  if ("CompressedParts" in o)
    try {
      var data = new Bin(B64Key.b64ToU8arr(o.CompressedParts).buffer),
        gzip = Bin.Gzip.decode(data);
      if (gzip.error)
        throw gzip.error;
      moreParts = JSON.parse(test_log.saveparts =
      //@ts-expect-error v.0.2.35 gzip.result is enough as ArrayLike, even
      //then this is still within try catch, better than duplicating big data
        Ship.utf8ToString(gzip.result));
      if (test_debug) {
        "oldLog" in console && typeof console.oldLog == "function" &&
          console.oldLog(test_log.saveparts);
        "addon" in console && typeof console.addon == "function" &&
          console.addon(test_log.saveparts.replace(/[^]{35}/g,
            function (m) {
              return m + "\n";
            }));
      }
      if (moreParts instanceof Array)
        moreParts.forEach(function (item) {
          allParts.push(decodePart(item, true));
        });
    } catch (err) {
      console.error("Decoding CompressedParts:", err);
    }
  // allParts.forEach(function (part) {
  //   /** @type {(a:Block,b:Block)=>number} */
  //   function orderPositions(a, b) {
  //     return a.position[1] === b.position[1] ?
  //       a.position[2] - b.position[2] :
  //       a.position[1] - b.position[1];
  //   }
  //   /** ordered by positions @see {orderPositions} */
  //   var ordered = allParts.slice().sort(orderPositions);
  //   for (var i = (part.properties.logicInputs || []).length; i-- > 0;) {
  //     HERE implement binary search for connected block position
  //   }
  //   CONTINUE? Logic.addLogic(part.internalName, part.properties, logics, all);
  // });
  var spaceship = new Ship(name, [0, -1], Ship.dateTime(), allParts);
  if ("BuildCost" in spaceship)
    spaceship.prop = {BuildCost: spaceship.BuildCost};
  spaceship.setSelected();
  Edit.Primitive.rotate(spaceship, 2);
  spaceship.setSelected([]);
  return spaceship;
};
/** @param {ArrayBuffer|Uint8Array|string|safe} mssss */
Ship.fromMSSSS = function (mssss) {
  if (typeof mssss != "string") {
    if (mssss instanceof ArrayBuffer)
      mssss = new Uint8Array(mssss);
    else if (!(mssss instanceof Uint8Array))
      return Ship.fromMSObject(mssss);
    for (var i = mssss.byteLength; i-- > 0;)
      mssss[i] ^= 19;
    test_log.savefile = mssss = Bin.Utf8.toString(mssss);
    if (test_debug) {
      "oldLog" in console && typeof console.oldLog == "function" &&
        console.oldLog(test_log.savefile);
      "addon" in console && typeof console.addon == "function" &&
        console.addon(test_log.savefile.replace(/[^]{35}/g,
          function (m) {
            return m + "\n";
          }));
    }
  }
  var string = mssss.trim();
  if (string[0] !== "{")
    return null;
  if (string.slice(-1)[0] !== "}") {
    // when original XOR masked file contains whitespace at end
    for (i = string.length; i-- > 0;)
      if (/\w/.test(String.fromCharCode(string.charCodeAt(i) ^ 19)))
        break;
    if ((string = string.slice(0, i + 1)).slice(-1)[0] !== "}")
      return null;
  }
  try {
    /** @type {unknown} */
    var result = JSON.parse(string)
    return Ship.fromMSObject(result || {});
  } catch (e) {
    console.error("Parsing .mssss:", e);
    return null;
  }
};
/** @readonly @param {Ship} ship @throws {Error} */
Ship.checkDBV = function (ship) {
  /** @TODO finish checkDBV (me later: nah, nope) */
  /** @param {Error} err */
  function at(err) {
    if (i !== -1)
      err.message += " for \"" + b[i].internalName + "\" block.";
    return err;
  }
  function notPositiveInteger(n) {
    return (n % 1 !== 0) || isNaN(n % 1) || n < 0;
  }
  /** @param {Prop} item @param {unknown[]} arr @param {number} id */
  function checkProperty(item, arr, id) {
    if (id === 803) {
      if (typeof arr[0] != "string")
        throw at(new Error("The \"c\" property requires type:" +
          " string at index: 0"));
      n = 1;
      return;
    }
    var def = item.default instanceof Array ? item.default : [];
    for (var j = 0; j < def.length; j++)
      if (typeof arr[n++] != typeof def[j])
        throw at(new Error("The \"c\" property requires type: " +
          typeof def[j] + " at index: " + (n - 1)));
    if (id === 791) {
      if (!(arr[0] instanceof Array && arr[0].length === 4) ||
        arr[0].some(function (e) {
          return notPositiveInteger(e) || n > 4;
        })) {
        throw at(new Error("Incorrect welgroups array"));
      }
    } else if (item instanceof props[1] || item instanceof props[2]) {
      if (notPositiveInteger(arr[n - 1])) {
        throw at(new Error("The \"c\" property requires positive" +
          " integer value at index: " + (n - 1)));
      }
    }
    var n0 = arr[n - 1];
    if ("max" in item && "min" in item && typeof n0 == "number") {
      if (n0 > item.max || n0 < item.min)
        throw at(new Error("Only values in range: " + item.min + " " +
          item.max + " are allowed at index: " + (n - 1) +
          " of \"c\" property"));
    }
    "@TO_DO ABANDONED UNFINISHED";
  }
  console.info("A" + "BAN" + "DONE" + atob("RCBVTkZJTklTSEVE"));
  rend_collisions = true;
  var props = Block.Properties.items, shipProp = ship.prop || {};
  for (var b = ship.blocks, i = b.length, msg = ""; i-- > 0;) {
    var id = Block.ID[b[i].internalName], pos = b[i].position;
    if (id < 690 || id > 959)
      console.warn("Non Droneboi: Conquest block " + b[i].internalName);
    // if (pos[1] % 1 || pos[2] % 1 || isNaN(pos[1] % 1 + pos[2] % 1))
    //   throw at(new Error("Fractial position: " + pos));
    var n = +b[i].rotation[2], arr = b[i].properties.customParameter;
    if (notPositiveInteger(Math.floor(n * 90)) || n > 3)
      throw new Error("Invalid rotation value isn't 0, 1, 2 or 3");
    if (typeof b[i].rotation[1] != "boolean")
      throw at(new Error("Flippable value (rotation[1]) is invalid"));
    if (b[i].rotation[1] && !Block.isFlippable(id))
      throw at(new Error("Block is not flippable"));
    n = Color.ID[b[i].properties.color || ""];
    if (n > 20 || n < 0)
      throw at(new Error("Unexisting color"));
    n = b[i].properties.weldGroup || 0;
    if (notPositiveInteger(n) || n > 4)
      throw at(new Error("Ivalid weld group"));
    var propsDef = Block.Properties.VALUE[id];
    if (!(arr instanceof Array))
      throw at(new Error("The array \"c\" property is required"));
    if (propsDef) {
      for (var j = 0, n = 0; j < propsDef.length; j++)
        checkProperty(propsDef[j], arr, id);
      if (arr.length !== n && !Logic.VALUE[id] && arr.length !== n + 1)
        throw at(new Error("The \"c\" property requires " + n +
          " items long array"));
    }
    arr = b[i].properties.nodeIndex;
    if (arr && !(arr instanceof Array && arr.every(function (e) {
      return typeof e == "number" && !isNaN(e % 1);
    }))) {
      throw at(new Error("The \"ni\" property can be (int) number[]"));
    }
    /** @TO_DO investigate bottom lines parallel collisions */
    var colliding = Block.Box2d.collide(b[i], b);
    if (colliding.length)
      throw at(new Error("There is some overlapping with \"" +
        colliding.map(function (e) {
          return e.internalName;
        }) + "\""));
  }
  var grid = shipProp.gridSize || null;
  grid = grid instanceof Ship.Grid ? grid : null;
  if (!grid || Ship.Grid.VALUE.indexOf(grid) === -1 || !grid.box2d)
    throw new Error("box2d shipGrid is required for safe export");
  if (typeof ship.name != "string")
    throw new Error("ship.name must be of type string.");
  colliding = Block.Box2d.collide(grid.box2d, ship.blocks, true);
  if (colliding && colliding.length)
    throw new Error("Detected block(s) reaching outside small grid: " +
      colliding.map(function (e) {
        return e.internalName;
      }));
  rend_collisions = false;
  return ship;
};
/** timeToString
 * @readonly @param {number} [t=Date.now()] @param {number} [f=1] ?1 */
Ship.dateTime = function (t, f) {
  // uses unix timestamp input
  if (typeof t !== "number")
    t = Math.floor(Date.now() / 1000);
  var i = 0, n, s, months = [30, 27, 30, 29, 30, 29, 30, 30, 29, 30, 29, 30];
  n = ((t % 60) * (f || 1) | 0) / (f || 1);
  s = ":" + (n < 10 ? "0" + n : n);
  n = (t = Math.floor(t / 60)) % 60;
  s = ":" + (n > 9 ? n : "0" + n) + s;
  s = " " + (t = Math.floor(t / 60)) % 24 + s;
  n = Math.floor(t / 24);
  t = Math.ceil(n % 365.25);
  if (t === 365 && !(n / 365.25 & 2))
    return "01.01." + Math.floor(n / 365.25 + 1971) + s;
  s = "." + (n / 365.25 + 1970 | 0) + s;
  if (n % 1461 > 788)
    t--;
  while (t > months[i])
    t -= months[i++] + 1;
  s = "." + (++i > 9 ? i : "0" + i) + s;
  t += 1 + +(n % 1461 === 789);
  return (t > 9 ? "" : "0") + t + s;
};
/** May throw an error!
 * @param {Uint8Array|ArrayBuffer} buffer @param {number} [i=0]
 * @throws {Error} */
Ship.utf8ToString = function (buffer, i) {
  var bin = new Bin(buffer instanceof Uint8Array ?
    buffer.buffer : 
    "length" in buffer ? new Uint8Array(buffer).buffer : buffer);
  bin.i = Number(i) || 0;
  var utf8 = Bin.Utf8.decode(bin);
  if (utf8.error)
    throw utf8.error;
  return utf8.result;
};
/** @param {string} name @param {number} type */
Ship.CustomInput = function CustomInput(name, type) {
  this.name = name;
  /** type: -1 = unknown, 0 = Button, 1 = Switch. */
  this.type = type;
  Object.seal(this);
};
Ship.CustomInput.prototype.toString = function () {
  return this.name;
};
/** @param {Block[]} blocks @param {safe|null} prop ShipProperties */
Ship.CustomInput.reassemble = function (blocks, prop) {
  // This Ship.CustomInput.reassemble code feels so ...loading ...brain error
  var temporary = (prop || {}).customInputs;
  /** @type {safe} custom input from savefile */
  var old, oldInputs = temporary instanceof Array ? temporary : [];
  /** @type {Ship.CustomInput[]} */
  var inputs = [], used = Block.Properties.getInputOptions(prop);
  for (var i = used.length, j = i; i-- > 0;)
    inputs[i] = new Ship.CustomInput(used[i], 0);
  for (j += i = oldInputs.length; i-- > 0;)
    if ((old = oldInputs[i]) instanceof Object) {
      inputs[--j] = new Ship.CustomInput("" + (old.n || old.name),
        typeof old.t == "number" ? old.t : +(old.type || 0));
      used[j] = inputs[j].name;
    } else
      console.warn("CustomInput check- not passed.");
  /** @param {unknown} customParam */
  function includeMissingInput(customParam) {
    if (!(customParam instanceof Array))
      return console.warn("ControlBlock check0 not passed.");
    var name = customParam[0];
    if (typeof name != "string")
      return console.warn("ControlBlock check1 not passed.");
    // if found then remeber to not include dplicates
    if (used.indexOf(name) === -1) {
      inputs.push(new Ship.CustomInput(name, -1));
      used.push(name);
    }
  }
  for (var i = blocks.length; i-- > 0;)
    if (blocks[i].internalName === "Control Block")
      includeMissingInput(blocks[i].properties.customParameter);
  if (inputs.length > j)
    (prop || (prop = {})).customInputs = inputs.slice(j);
  return prop;
};
/** instance is frozen
 * (keeping reference to mode object also keeps its old ship object)
 * @typedef Ship.Mode @property {EditMode} mode @property {()=>Ship} getShip
 * @param {EditMode} mode @param {Ship|(()=>Ship)} ship */
Ship.Mode = function (mode, ship) {
  /** @readonly */
  this.mode = mode;
  /** @readonly */
  this.getShip = ship instanceof Ship ? __private(ship) : ship;
  Object.freeze(this);
};
// when encoding ship, it might need to be in "Ship" mode
/** @readonly @type {Ship.Mode} *///@ts-expect-error
Ship.Mode.NONE = new Ship.Mode("Ship", new Ship("", [], "", []));
/** adds a layer for the parser to pass stored global ship in mode
 * to parse function, later parser calls only return the parse function
 * result and not do parsing again (in case it just modifies global
 * ship /the usual case which recycles global @see {ship} object)
 * @param {EditMode} mode
 * @param {Ship} globalShip @param {(ship:Ship)=>Ship} parse */
Ship.Mode.useParser = function (mode, globalShip, parse) {
  var isParsed = !1;
  return new Ship.Mode(mode, function () {
    if (isParsed)
      return globalShip;
    globalShip = parse(globalShip);
    isParsed = !0;
    return globalShip;
  });
};
/** insctace is frozen, class is frozen
 * @param {{dbv?:number,grid?:number}} indexes @param {string} game
 * @param {string} name @param {Box2dPath|null} box2d */
Ship.Grid = function Grid(game, name, box2d, indexes) {
  /** @readonly */
  this.game = game;
  /** @readonly */
  this.name = name;
  /** @readonly */
  this.dbvIndex = indexes.dbv;
  /** @readonly */
  this.box2d = box2d ? Object.freeze(box2d) : null;
  /** @readonly */
  this.gridIndex = indexes.grid;
  Object.freeze(this);
};
Ship.Grid.prototype.toString = function () {
  return "[object Ship.Grid " + this.name + "]";
};
/** GG @param {{[key:number]:[game:string,name:string,dbvId:number]}} data */
Ship.Grid.generateGrids = function (data) {
  /** @type {(Ship.Grid|undefined)[]} */
  var grids = [], e = data[0];
  for (var p in data)
    if (OP.call(data, p) && typeof +p == "number" && (e = data[p])) {
      var opt = {grid: +p, dbv: e[2]};
      grids[p] = new Ship.Grid(e[0], e[1], Block.Box2d.GRID[e[1]], opt);
    }
  return grids;
};
Ship.Grid.VALUE = Ship.Grid.generateGrids({
  63: ["Droneboi: Conquest", "Small", 0],
  62: ["Droneboi: Conquest", "Medium", 1],
  61: ["Droneboi: Conquest", "Large", 2],
  60: ["Droneboi: Conquest", "Dreambox", 3],
  55: ["Droneboi", "Career", 1],
  54: ["Droneboi", "Sandbox", 2]
});
Data.nameMethods(Ship);
Object.freeze(Ship.Mode);
Object.freeze(Ship.Grid);

// generating Eagle's Pazik (Modular Spaceships Space Ship)
/** global ship that's being rendered and edited */
var ship = Ship.fromObject({name: "Pazik_Mk1_Emil_", blocks: "Pazik"});
// var block = new Block("Block", [0, 0, 0], [0, !0, 0]),
//   ship = new Ship("None", [0, 9], "never", [block]);

/** class for old Deltarealm base64 prototype keys code
 * @namespace @typedef {never} B64Key @returns {never} */
function B64Key() {
  throw new TypeError("Illegal constructor");
}
B64Key.i = 0;
B64Key.j = 0;
B64Key.buffer = new Uint8Array(0);
B64Key.draw = Data.generateValues("draw");
/** May throw error! @function base64ToUint8array @throws {Error} */
B64Key.b64ToU8arr = function base64ToUint8array(base64) {
  var uint8array = [], buffer = 0, i = 0, p = 0, c;
  for (; i < base64.length; i++) {
    c = base64.charCodeAt(i);
    if (c > 64)
      (c & 223) < 91 ? c -= c & 32 ? 71 : 65 : c = 128;
    else if (c < 58)
      c > 46 ? c === 47 ? c = 63 : c += 4 : c === 43 ? c = 62 : c = 128;
    else if (c === 61) {
      if (i & 2) {
        i & 1 ?
          i + 1 === base64.length ?
            p = 0 :
            c = 129 :
            i + 2 === base64.length && base64.charAt(i + 1) === "=" ?
              p = +!(i += 2) :
              c = 137;
        buffer !== 0 ? c = 145 : 0;
      } else
        c = 130;
    } else
      c = 128;
    if (c & 128)
      throw new Error(["char", "padding", "padding char"][c & 7] +
        " error " + (c >> 3 & 3 ) + " : " + buffer + " pos.: " + i);
    buffer = (buffer << 6) | c;
    if (p) {
      uint8array.push(buffer >> (p -= 2) & 255);
      buffer &= 63 >> (i << 1 & 6);
    } else
      p = 6;
  }
  return new Uint8Array(uint8array);
};
/** @function uint8arrayToBase64 @param {Uint8Array} uint8array */
B64Key.u8arrToB64 = function uint8arrayToBase64(uint8array) {
  var string = "", buffer = 0, i = 0, p = 0, c;
  function codeChar() {
    return c < 52 ? c < 26 ? 65 : 71 : c < 62 ? -4 : c < 63 ? -19 : -16;
  }
  for (; i < uint8array.length; i++) {
    buffer = buffer << 8 | (c = uint8array[i]);
    if (p == 4) {
      c = buffer >> 6;
      string += String.fromCharCode(c + codeChar());
      c = buffer & 63;
      buffer = p = 0;
    } else {
      c = buffer >> (p += 2);
      buffer &= 15 >> (p & 2);
    }
    string += String.fromCharCode(c += codeChar());
  }
  if (p) {
    c = buffer << 6 - p;
    c += codeChar();
    string += String.fromCharCode(c) + (p & 4 ? "=" : "==");
  }
  return string;
};

// the initial source used can be found here:
// https://github.com/KaaBEL/Deltarealm-b64-keys/blob/main/index.html#LC827
/** @param {[number,number,number]} r @returns {Rotation} */
B64Key.rotateBlock = function (r) {
  /** @type {0|1|2|3} rotation, (angle => of axis) */
  var rot = 0, i = 3, angle = 0, tmp = [];
  /** @type {0|1|2} other/mirored side */
  var face = 1, order, o_side = !1;
  r.forEach(function (el) {
    el = Math.round((el % 360) / 90);
    if (el < 0)
      el += 4;
    tmp.push(el);
  });
  r = [tmp[0], tmp[1], tmp[2]];
  switch (r[0]) {
    case 1:
      //@ts-expect-error
      return [2, !0, r[1] + 4 - r[2] & 3];
    case 2:
      r[0] = 0;
      r[1] = r[1] + 2 & 3;
      r[2] = r[2] + 2 & 3;
      break;
    case 3:
      //@ts-expect-error
      return [2, !1, r[1] + r[2] & 3];
  }
  while (i-- > 0)
    if (r[i]) {
      angle = r[i];
      if (i === 1)
        //@ts-expect-error
        rot = (rot + angle) & 3;
      else {
        order = face === +!i;
        if (angle & 1)
          face = order ? 2 : 0;
        if (angle + +order > 1 && angle + +order < 4)
          o_side = !o_side;
        switch (i) {
          case 1:
            if (angle !== 2)
              //@ts-expect-error
              rot = rot + angle & 3;
          case 2:
            if (o_side === !0)
              rot = 2;
            break;
        }
      }
    }
  return [face, o_side, rot];
};
// sorts blocks by position x than y than z
B64Key.sortShip = function () {
  var i, l, n = 0, vals, refs, b = ship.blocks, _b = [];
  if ((l = ship.blocks.length) > 0x7fffffff)
    return er("too much blocks");
  vals = new Uint32Array(l);
  while (l-- > 0)
    for (i = 0; i < 3; i++) {
      n = b[l].position[i] + 511;
      if (n < 0 || n > 1023)
        return er("block too far in axis " + "xyz"[i] + ", l: " + l);
      vals[l] = (vals[l] << 10) + n;
    }
  i = 0;
  refs = [];
  for (var u, d; i < vals.length; i++) {
    u = i;
    d = 0;
    while (u !== d) {
      n = u + d >> 1;
      if (vals[refs[n]] > vals[i])
        u = n;
      else if (vals[refs[n]] < vals[i])
        d = ++n;
      else
        break;
    }
    if (u === d) {
      for (d = refs.length; d > n; d--)
        refs[d] = refs[d - 1];
      refs[d] = i;
    }
  }
  for (i = refs.length; i-- > 0;)
    _b[i] = b[refs[i]];
  ship.blocks = _b;
  return ship;
};
B64Key.wBit = function (b) {
  if (b)
    B64Key.buffer[B64Key.i] |= 1 << B64Key.j;
  else
    B64Key.buffer[B64Key.i] &= 255 - (1 << B64Key.j);
  if (++B64Key.j > 7) {
    B64Key.i++;
    B64Key.j = 0;
  }
};
/** v.0.2.35+ binaray write functions were moved to @see {Bin.wMsbfBits} */
B64Key.wMSBfirst = function (l, n) {
  for (var i1 = B64Key.i += l, buffer = B64Key.buffer; l-- > 0; n >>= 8)
    buffer[--i1] = n & 255;
  return n;
};
/** @param {number[]} arr signed int[], empty array decodes as [0] */
B64Key.wVersion = function (arr) {//3h_
  for (var l = 0, m = 0, n = 64, buffer = B64Key.buffer; !0;) {
    if (arr[l] < 1 && 1 / arr[l] < 0) {
      buffer[B64Key.i++] = 64;
      (arr = arr.slice())[l] *= -1;
    }
    while (arr[l] >= n--)
      n = 64 << (m += 6);
    buffer[B64Key.i++] = arr[l] >> m;
    while (m) {
      buffer[B64Key.i - 1] |= 64;
      m -= 6;
      n >>= 6;
      buffer[B64Key.i++] = (arr[l] & n) >> m;
    }
    if (++l < arr.length)
      buffer[B64Key.i - 1] |= 128;
    else
      break;
  }
};

/** base64 key prototype
  @param {Ship} ship sensitive to dbv grid since v.0.2.1 */
B64Key.encode = function encodeCmprsShip(ship) {
  // version 0.0.significantVersion
  // versions 16 and further will significantVersion of Db Vehicle editor
  if (ship.getMode().mode !== "Ship")
    console.warn("Converting Ship that isn't Ship.Mode \"Ship\".");
  var l, n, id, p_i, chunkEnd, s, propertiesStr = "";
  var propertiesRef = [], b, arr, min, max, prev, size = [], sizeB = [];
  // id length
  // changed to 10 from 4
  var IDLEN = 10;
  B64Key.i = B64Key.j = 0;
  var buffer = B64Key.buffer = new Uint8Array(1040);
  // array of pointers to arrays with kBs of file (1024 + buffer of 16 bytes)
  /** @type {number[]} */
  var rotations = [], kB = [buffer];
  // data block: compression version
  B64Key.wVersion([0, 0, Ship.VERSION]);
  // data block: name
  if ((l = ship.name.length) > 255)
    console.warn("too long name (" + l + ") set to: " + (l = 255));
  // for the stupid that put this before l check, the check is for a reason
  buffer[B64Key.i++] = l;
  for (n = 0; n < l;) {
    s = ship.name.charCodeAt(n++);
    buffer[B64Key.i++] = s > 31 && s < 127 || s > 8 && s < 11 ? s : 63;
  }
  // data block: game version
  arr = ship.gameVersion;
  B64Key.wVersion(arr);
  for (l = 0; l < 3 && arr.length; l++)
    if (arr[l] > [0, 1, 2][l])
      console.warn("unknown game version");
  // data block: date and time (seconds from  26.1.2022 16:48 UTC)
  B64Key.wMSBfirst(4, Date.now() / 1e3 - 1643215695);
  // data block: blocks
  B64Key.sortShip();
  b = ship.blocks;
  var isDBVehicle = (((ship.prop || {}).gridSize || {}).game ||
      "").slice(0, 8) === "Droneboi",
    dbvVehicle = isDBVehicle ? Ship.toDBV(ship) : {b: [], nc: []};
  // blocks length
  B64Key.wBit(n = (l = b.length) > 8191);
  Bin.wMsbfBits(B64Key, n ? 21 : 13, l);
  if (!l) {
    console.log("empty ship (no blocks)");
    if (B64Key.j)
      B64Key.i++;
    arr = new Uint8Array(B64Key.i);
    while (B64Key.i-- > 0)
      arr[B64Key.i] = buffer[B64Key.i];
    return arr;
  }
  // ID bit length (3 bits) + 4 (IDLEN)
  Bin.wMsbfBits(B64Key, 3, IDLEN - 4);
  arr = b[--l].position;
  min = [arr[0], arr[1], arr[2]];
  max = [arr[0], arr[1], arr[2]];
  while (l-- > 0) {
    arr = b[l].position;
    for (n = 0; n < 3; n++)
      if (arr[n] > max[n])
        max[n] = arr[n];
      else if (arr[n] < min[n])
        min[n] = arr[n];
  }
  // pairs min and max blocks positions in each axis - xyz
  for (n = 0, l = 6; n < 3; ++n > 1 ? l = 8 : 0) {
    if (Bin.wMsbfBits(B64Key, l, min[n] + (1 << l - 1) - 1))
      return er("ship too far in axis: " + "xyz"[n]);
    if (Bin.wMsbfBits(B64Key, l, max[n] + (1 << l - 1) - 1))
      return er("ship too far in axis: " + "xyz"[n]);
  }
  /** @param {Block} block */
  function fixedBlock(block) {
    // ID
    Bin.wMsbfBits(B64Key, IDLEN, id = Block.ID[block.internalName]);
    // position
    Bin.wMsbfBits(B64Key, 8, block.position[2] + 127);
    Bin.wMsbfBits(B64Key, 6, block.position[1] + 31);
    Bin.wMsbfBits(B64Key, 6, block.position[0] + 31);
    /** rotation @type {number|Rotation} */
    var r = block.rotation;
    Bin.wMsbfBits(B64Key, 5, r = r[2] | +r[1] << 2 | r[0] << 3);
    // are properties?
    checkProperties(block.properties, block);
    rotations[id] = r;
    if (B64Key.j) {
      B64Key.i++;
      B64Key.j = 0;
    }
  }
  function endings() {
    // handles chunk endings, kB borders or both
    if (B64Key.i > chunkEnd) {
      prev = [B64Key.i, B64Key.j, 0];
      n = B64Key.i = chunkEnd + 8;
      B64Key.j = 0;
      // six bits after chunkending
      Bin.wMsbfBits(B64Key, 6, (chunkEnd << 3) + 7 - p_i);
      fixedBlock(b[l]);
      n = B64Key.i - n;
      B64Key.i = chunkEnd + 1;
      B64Key.j = B64Key.i + n;
      chunkEnd += n + 512;
      while(B64Key.i < B64Key.j) {
        buffer[B64Key.i + n] = buffer[B64Key.i];
        buffer[B64Key.i] = buffer[B64Key.i + 7];
        buffer[B64Key.i + 7] = 0;
        B64Key.i++;
      }
      B64Key.i = prev[0] + n;
      B64Key.j = prev[1];
      for (n = 1 << IDLEN; n-- > 0;)
        rotations[n] = 8;
    }
    if (B64Key.i > 1023) {
      prev = buffer;
      buffer = new Uint8Array(1040);
      p_i -= 1024;
      chunkEnd -= 1024;
      B64Key.i -= 1024;
      for (n = 0; n < 16; n++)
        buffer[n] = prev[n | 1024];
      kB.push(B64Key.buffer = buffer);
    }
  }
  function checkProperties(prpt, block) {
    isDBVehicle && function (e) {
      prpt = JSON.parse(JSON.stringify(e));
      delete prpt.n;
      delete prpt.p;
      delete prpt.r;
      delete prpt.f;
    }(dbvVehicle.b[ship.blocks.indexOf(block)]);
    var p, s = JSON.stringify(prpt);
    // Has properties
    B64Key.wBit(s !== "{}");
    if (s !== "{}")
      if (p = propertiesStr.indexOf(s) + 1)
        // stores properties for later
        // debug by adding " - 1"
        propertiesRef.push(p - 1, s.length);
      else {
        propertiesRef.push(propertiesStr.length, s.length);
        propertiesStr += s;
      }
  }
  // sets up ship sizes and relative rotations
  for (n = 3; n-- > 0; sizeB[n] = l) {
    size[n] = max[n] - min[n] + 1;
    for (l = 8, s = 128; size[n] < s; --l)
      s >>= 1;
  }
  for (n = 1 << IDLEN; n-- > 0;)
    rotations[n] = 8;
  // first block (fixed)
  fixedBlock(b[0]);
  // previous i
  p_i = B64Key.i << 3;
  chunkEnd = B64Key.i + 511;
  // relative blocks string
  for (l = 1, arr = b[0].position; l < b.length; l++) {
    p_i = (B64Key.i << 3) + B64Key.j;
    // ID
    Bin.wMsbfBits(B64Key, IDLEN, id = Block.ID[b[l].internalName]);
    // relative position
    prev = [arr[0], arr[1], arr[2]];
    arr = b[l].position;
    n = 2;
    s = arr[n] - prev[n] - 1;
    if (s < 0) {
      s += size[n];
      prev[1]++;
    }
    B64Key.wBit(s);
    if (s)
      Bin.wMsbfBits(B64Key, sizeB[n], s - 1);
    while (n-- > 0) {
      // relative y and x position
      if (arr[n] < prev[n]) {
        if (n < 1)
          return er("weird error");
        else
          s = arr[n] + size[n] - prev[n];
        prev[0]++;
      } else
        s = arr[n] - prev[n];
      B64Key.wBit(s);
      if (s)
        Bin.wMsbfBits(B64Key, sizeB[n], s - 1);
    }
    // optionaly relative rotation
    var rot = b[l].rotation;
    n = rot[2] | +rot[1] << 2 | rot[0] << 3;
    B64Key.wBit(s = rotations[id] !== n);
    if (s)
      Bin.wMsbfBits(B64Key, 5, n);
    rotations[id] = n;
    checkProperties(b[l].properties, b[l]);
    endings();
  }
  if (B64Key.j)
    B64Key.i++;
  chunkEnd = B64Key.i - 1;
  // last/ending chunk
  // only if proceeding relative chunk??! unsure
  --l && endings();
  // data block: properties
  if (propertiesRef.length) {
    // just indexes and lengths of JSON strings
    var nodes = isDBVehicle && dbvVehicle.nc.map(function (e) {
      return [e.Item1, e.Item2];
    });
    s = JSON.stringify([propertiesRef, propertiesStr, 0, nodes]);
    for (n = 0; n < s.length;) {
      buffer[B64Key.i++] = s.charCodeAt(n++);
      if (B64Key.i > 1023) {
        kB.push(B64Key.buffer = buffer = new Uint8Array(1040));
        B64Key.i = 0;
      }
    }
  }
  // joins binary data of required length to one file
  B64Key.buffer = buffer =
    new Uint8Array((kB.length - 1 << 10) + B64Key.i);
  // How did it with new Uint8Array(), zero length Uint8Array?
  B64Key.j = l = 0;
  for (; l < buffer.length; kB[B64Key.j++] = new Uint8Array(1040)) {
    (n = buffer.length - l) > 1023 ? n = 1024 : 0;
    arr = kB[B64Key.j];
    for (B64Key.i = 0; B64Key.i < n;)
      buffer[l++] = arr[B64Key.i++];
  }
  return buffer;
};
/** v.0.2.35+ binaray get (read) functions were moved to @see {Bin.rBit} */
B64Key.gVersion = function gVersion() {
  /** @type {number[]} int[] */
  var version = [], n = 0, buffer = B64Key.buffer, negative = 0;
  B64Key.i--;
  do {
    version.push(negative = 0);
    do {
      version[n] = (version[n] << 6) + (buffer[++B64Key.i] & 63);
      negative |= +!version[n] | (negative & 1) << 1;
    } while (buffer[B64Key.i] & 64);
    negative === 3 ? version[n++] *= -1 : n++;
  } while (buffer[B64Key.i] & 128);
  B64Key.i++;
  return version;
};
/** @param {number} n rotation by 5 bit index @returns dr rotation */
B64Key.gBlockRotation = function (n) {
  if (n > 23)
    return er("invalid input");
  var arr = [0, 0, 0];
  arr[+(n < 8) << 1] = [90, 270, 0, 180, 270, 90][n >> 2];
  arr[n & 16 ? 2 : 1] = (
    n & 4 && (n & 16 ? n & 1 : !(n & 8)) ?
      n + 2 & 3 :
      n & 3
  ) * 90;
  return arr;
};
/** @param {Uint8Array|undefined} [cmprsShip] last updated in v.0.2.1  */
B64Key.decode = function decodeCmprsShip(cmprsShip) {
  // ? version 0.0.1! the existing prototype specification is for v.0.0
  var n = 0, l, pl, chunkEnd, id, IDLEN, BLEN, s = "", arr = [];
  var prev = [], b = [], min = [],  max = [], size = [], sizeB = [];
  var rot = [], properties = [], obj, ship = {}, p_i, num = 0;
  var bin = B64Key, buffer = bin.buffer;
  bin.i = bin.j = 0;
  if (cmprsShip !== UDF)
    bin.buffer = buffer = cmprsShip;
  // data block: compression version (and check)
  arr = bin.gVersion();
  while (n < 2)
    if (arr[n++] > 0)
      return er("unknown file vesrion");
  if (arr.length > 2 && arr[2] > 15)
    ship.significantVersion = arr[2];
  // data block: name
  l = buffer[bin.i++];
  while (l-- > 0)
    s += String.fromCharCode(buffer[bin.i++]);
  ship.name = s;
  // data block: game version
  ship.gameVersion = bin.gVersion().join(".");
  // data block: date and time
  // ...of compression as I don't have date and time parse
  s = Ship.dateTime(Bin.rMsbf(bin, 4) + 1643215695);
  ship.dateTime = "compressed: " + s + " UTC";
  // data block: blocks
  // blocks length
  BLEN = Bin.rMsbfBits(bin, Bin.rBit(bin) ? 21 : 13);
  ship.blocks = b;
  if (!BLEN) {
    if (bin.i > buffer.length)
      return er("unexpected end of data");
    console.log("read empty ship (no blocks)");
    return ship;
  }
  // ID bit length
  IDLEN = Bin.rMsbfBits(bin, 3) + 4;
  // min max positions
  for (n = 0, l = 6; n < 3; ++n > 1 ? l = 8 : 0) {
    min[n] = Bin.rMsbfBits(bin, l);
    max[n] = Bin.rMsbfBits(bin, l);
    min[n] -= (1 << l - 1) - 1;
    max[n] -= (1 << l - 1) - 1;
  }
  /** @param {boolean} [b=!0] first block */
  function fixedBlock(b) {
    if (b === UDF)
      b = !0;
    var obj = {}, num = 0;
    // ID
    obj.internalName = Block.NAME[id = Bin.rMsbfBits(bin, IDLEN)];
    // position
    obj.position = arr = [];
    arr[2] = Bin.rMsbfBits(bin, 8) - 127;
    arr[1] = Bin.rMsbfBits(bin, 6) - 31;
    arr[0] = Bin.rMsbfBits(bin, 6) - 31;
    // rotation
    num = Bin.rMsbfBits(bin, 5);
    // !!!not tested rotation index to Rotation type
    obj.rotation = [num >> 3, (num & 4) > 0, num & 3];
    obj.properties = {};
    // has properties
    if (Bin.rBit(bin) && b)
      properties.push(0);
    if (b) {
      prev = arr;
      rot[id] = num;
    }
    if (bin.j) {
      bin.i++;
      bin.j = 0;
    }
    return obj;
  }
  function relativeBlock() {
    p_i = (bin.i << 3) + bin.j;
    var obj = {}, num = 0;
    // ID
    obj.internalName = Block.NAME[id = Bin.rMsbfBits(bin, IDLEN)];
    // relative x position
    obj.position = arr = [prev[0], prev[1], prev[2]];
    if (isDBVehicle)
      obj.position = [prev[1], prev[2]];
    arr[2] += Bin.rBit(bin) ? Bin.rMsbfBits(bin, sizeB[2]) + 2 : 1;
    if (arr[n = 2] > max[2]) {
      arr[2] -= size[2];
      arr[1]++;
    }
    while (n-- > 0) {
      // relative y and z positions
      arr[n] += Bin.rBit(bin) ? Bin.rMsbfBits(bin, sizeB[n]) + 1 : 0;
      if (arr[n] > max[n]) {
        if (n < 1)
          return er("blocks doesn't fit in box");
        arr[1] -= size[1];
        arr[0]++;
      }
    }
    // optionaly relative rotation
    num = Bin.rBit(bin) ? Bin.rMsbfBits(bin, 5) : rot[id];
    // !!!not tested rotation index to Rotation type
    obj.rotation = [num >> 3, (num & 4) > 0, num & 3];
    obj.properties = {};
    // has properties
    if (Bin.rBit(bin) && bin.i < chunkEnd)
      properties.push(l);
    if (bin.i + +!!bin.j > chunkEnd)
      return "";
    prev = arr;
    rot[id] = num;
    b[l] = obj;
    return "";
  }
  function chunkEnding() {
    // handles chunk ends
    var n_0, n_1, buf_0;
    if (n_0 = B64Key.i + +!!B64Key.j > chunkEnd) {
      B64Key.i = chunkEnd;
      B64Key.j = 0;
    }
    if ((--chunkEnd << 3) + 7 - p_i !== Bin.rMsbfBits(B64Key, 6)) {
      b[l = b.length = ++pl] = obj = fixedBlock();
      console.warn("corrupted chunk: " + (p_i >> 13));
    } else
      obj = fixedBlock(!1);
    var r = obj.rotation;
    //@ts-expect-error
    B64Key.gBlockRotation(r[2] | +r[1] << 2 | r[0] << 3);
    n_1 = B64Key.i;
    if (n_0) {
      buf_0 = buffer;
      B64Key.buffer = buffer = new Uint8Array(16);
      B64Key.i = n_0 = p_i >> 3;
      B64Key.j = p_i & 7;
      for (n = 0; B64Key.i <= chunkEnd;)
        buffer[n++] = buf_0[B64Key.i++];
      for (B64Key.i = n_1; n < 8;)
        buffer[n++] = buf_0[B64Key.i++];
      B64Key.i = 0;
      relativeBlock();
      B64Key.i += n_0 + n_1 - chunkEnd - 1;
      B64Key.buffer = buffer = buf_0;
    }
    chunkEnd = n_1 + 512;
    if (JSON.stringify(obj) !== JSON.stringify(b[l])) {
      BLEN -= l - ++pl;
      b[l = b.length = pl] = obj;
      console.warn("corrupted chunk: " + (p_i >> 13));
      prev = obj.position;
    }
    for (n = 1 << IDLEN; n-- > 0;)
      rot[n] = 8;
  }
  // sets up ship sizes and relative values
  for (n = 3; n-- > 0; sizeB[n] = l) {
    size[n] = max[n] - min[n] + 1;
    for (l = 8, num = 128; size[n] < num; --l)
      num >>= 1;
  }
  for (n = 1 << IDLEN; n-- > 0;)
    rot[n] = 8;
  // first block
  b[pl = l = 0] = fixedBlock();
  p_i = B64Key.i << 3;
  chunkEnd = B64Key.i + 512;
  var v;
  while (++l < BLEN) {
    if (+(v = relativeBlock()) && B64Key.i < chunkEnd)
      return v;
    if (B64Key.i >= chunkEnd)
      chunkEnding();
  }
  if (B64Key.j) {
    B64Key.i++;
    B64Key.j = 0;
  }
  chunkEnd = B64Key.i;
  l--;
  // last/ending chunk
  chunkEnding();
  // data block: properties
  if (l = properties.length) {
    if (buffer[buffer.length - 1] !== 93)
      return er("unexpected end of data");
    for (s = ""; B64Key.i < buffer.length;)
      s += String.fromCharCode(buffer[B64Key.i++]);
    try {
      arr = JSON.parse(s);
    } catch (err) {
      if (err) {
        console.error(err);
        return ship;
      }
    }
    if (typeof arr[2] == "string")
      "Parse the compressed properties.";
    s = arr[1];
    var isDBVehicle = arr[3] instanceof Array;
    if (isDBVehicle)
      ship.prop = {nc: arr[3]};
    arr = arr[0];
    for (B64Key.i = l - 1 << 1; l-- > 0; B64Key.i -= 2) {
      obj = JSON.parse(s.slice(arr[B64Key.i],
        arr[B64Key.i] + arr[B64Key.i | 1]));
      if (isDBVehicle) {
        var block = b[properties[l]];
        for (var p in obj)
          if (OP.call(obj, p) && p !== "__proto__")
            block[p] = obj[p];
      } else
        b[properties[l]].properties = obj;
      // (v.0.1.55) compatibility with old keys for control property
      if ("control" in obj && !("customParameter" in obj))
        obj.customParameter = obj.control;
    }
  }
  return ship;
};
/** function used for debugging encode/decode */
// just converts Uint8Array to string with binary numbers in DevTools
B64Key.binaryData = function ($help) {
  if (typeof $help === "boolean")
    return "args: ArrayBuffer | Array (data), ?[?from, to] (slice), ?bytesiz\
e, ?isMSBF=false :displays data in bits(for viewing data)";
  var i = 1, j = 0, l, bs = 0, bit = 1, s, slice = [0], a = arguments;
  if (a[1] instanceof Array && a[1].length) {
    i++;
    if (a[1].length > 1)
      slice[0] = a[1].shift();
    slice.push(a[1][0]);
  }
  if (typeof ArrayBuffer != UDF + "" && a[0] instanceof ArrayBuffer)
    a[0] = new Uint8Array(a[0]);
  if (typeof a[0].BYTES_PER_ELEMENT === "number")
    bs = a[0].BYTES_PER_ELEMENT * 8 >>> 0;
  else if (!(a[0] instanceof Array) || typeof a[i] !== "number")
    throw new TypeError("requires ArrayBuffer or Array and bytesize");
  slice.push(a[0].length);
  if (1 / slice[1] < 0)
    slice[1] += a[0].length;
  if (typeof a[i] === "number")
    bs = a[i++] * 8 >>> 0;
  if (typeof a[i] === "boolean" && a[i])
    for (i = slice[0], l = slice[1], s = "BigEndian " + i + ":"; 1;) {
      for (j = 0; j < bs; s += j & 7 ? "" : " ")
        s += a[0][i] & 1 << bs - ++j ? "1" : "0";
      if (++i >= l)
        return s;
      s = s.replace(/ ?$/, " ") + i + ":";
    }
  // bits are ordered as they are read be decoding
  for (i = slice[0], l = slice[1], s = "LSbitF+LE! " + i + ":"; 1;) {
    for (j = 0, bit = 1; j++ < bs; bit <<= 1)
      s += (a[0][i] & bit ? "1" : "0") + (j & 7 ? "" : " ");
    if (++i >= l)
      return s;
    s = s.replace(/ ?$/, " ") + i + ":";
  }
};
/** function for manual use to check rotations or/and rotation index
 * @param {[number, number, number]} arr */
B64Key.rotationIndex = function (arr) {
  var rot = B64Key.rotateBlock(arr);
  var num = rot[2] | +rot[1] << 2 | rot[0] << 3;
  var r = B64Key.gBlockRotation(num);
  if (typeof r == "string")
    throw new Error(r);
  return [r[0], r[1], r[2], num];
};
/** piece of history
 * @param {CanvasRenderingContext2D} rc
 * @param {Block} block */
B64Key.drawBlock = function (rc, block) {
  if (typeof Tool != "function" || !("drawPathRc" in Tool))
    throw Error("class Tool is not availible");
  /** @param {any} face @param {any} mirr @param {number} rot */
  function rotatePath(face, mirr, rot) {
    /** @param {number} add @param {number} multiply */
    function format(add, multiply) {
      return (face[++i + 1 - add] * multiply << 10).toString(16);
    }
    var x = rot > 1 ? -1 : 1 , y = +(rot && rot < 3) ^ mirr ? -1 : 1,
      i = 0, c, str = face[0].replace(/ /g, ","), path = "";
    if (rot & 1)
      while (i < str.length)
        if ((c = str.charCodeAt(i) & 95) === 72)
          path += (str[i] === "h" ? " v" : " V") + format(1, x);
        else if (c === 86)
          path += (str[i] === "v" ? " h" : " H") + format(1, y);
        else {
          if (c > 64 && c < 91)
            path += " ";
          path += str[i] + format(0, y) + str[i] + format(2, x);
        }
    else
      while (i < str.length)
        if ((c = str.charCodeAt(i) & 95) === 72)
          path += " " + str[i] + format(1, x);
        else if (c === 86)
          path += " " + str[i] + format(1, y);
        else {
          if (c > 64 && c < 91)
            path += " ";
          path += str[i] + format(1, x) + str[i] + format(1, y);
        }
    return path;
  }
  function procsColor(clr) {
    if (n > 128)
      return 255 - ((255 - clr) * (255 - n) >> 7);
    else if (n < 128)
      return clr * n >> 7;
    return clr;
  }
  rc.canvas.width = rc.canvas.height = 80;
  var b_dat = B64Key.draw[Block.ID[block.internalName]] || [],
    p = block.position;
    // posX = w_mid - p[0] * 16 + 8,
    // posY = h_mid + p[2] * 16 + 8;
  var n = p[1] * 4 + 128,
    r = block.rotation,
    g_dat = [];
  try {
    g_dat = JSON.parse(Data.groups[b_dat[r[0] + +r[1] * 3]]);
  } catch (e) {
    console.error(e instanceof Error ? e.message : e,
      block.internalName + " b_dat: ", b_dat, " i: ", r[0] + +r[1] * 3);
  }
  // -r[1] -> !r[1] superbug solved!1!!
  r = [r[0], g_dat.pop() ? !r[1] : r[1], r[2]];
  r[2] =
    /** @type {0|1|2|3} */
    (r[2] + g_dat.pop() & 3);
  while (g_dat.length) {
    var path = "";
    rc.fillStyle = "#" + [0, 0, 0].map(function () {
      return ("0" + procsColor(g_dat.pop()).toString(16)).slice(-2);
    }).join("");
    var arr = g_dat.pop();
    while (arr.length)
      path += rotatePath(Data.paths[arr.pop()], r[1], r[2]);
    Tool.drawPathRc(new Tool("", "Ma000,a000" + path + " z"));
  }
}

Edit.save(ship);
if (ship.name === "Pazik_Mk1_Emil_") {
  Edit.select(ship);
  Edit.rotate(ship, 2);
  Edit.select(ship, []);
}

//@ts-expect-error exporting but not exports weird stuff
var api = typeof module == "undefined" ? {} : module.exports;
api.version_code_js = version_code_js;
api.OP = OP;
api.OC = OC;
api.F = F;
api.__extends = __extends;
api.__private = __private;
api.er = er;
api.Initial = Initial;
api.Data = Data;
api.Logic = Logic;
api.Color = Color;
api.Physics = Physics;
api.Bin = Bin;
api.test_collbxs = test_collbxs;
api.test_debugbox2collisions = test_debugbox2collisions;
api.Block = Block;
api.Edit = Edit;
api.Ship = Ship;
api.ship = ship;
api.B64Key = B64Key;
