
  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1024, "4XpEwPYoyEFxPYpAH4W7QQAAgD7heuBB7FGwwI/C+UFI4XpA7FEJQoXrgcDNzCBCMzMDQClcKUKF61G/4Xo8QjMzq0AUrkJCKVyPwNejSEKkcL2/XI9mQs3MlEApXGNCpHClwDMzd0IAAEA/w/V4QgrXU8DXI4RCAAAAAAAAAAACAAAAAwAAAAQAAAAHAAAACQAAAAgAAAAAAAAAAAAAAGZm4kF7FCZCH4VCQjMzc0JmZpJC");
}
function asmFunc(imports) {
 var buffer = new ArrayBuffer(131072);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var GOT_data_internal___memory_base = 0;
 function data() {
  return GOT_data_internal___memory_base + 1216 | 0 | 0;
 }
 
 function caches() {
  return GOT_data_internal___memory_base + 1408 | 0 | 0;
 }
 
 function hazards() {
  return GOT_data_internal___memory_base + 1920 | 0 | 0;
 }
 
 function size() {
  return HEAP32[(GOT_data_internal___memory_base + 1980 | 0) >> 2] | 0 | 0;
 }
 
 function start($0, $1, $2, $3) {
  $0 = $0 | 0;
  $1 = $1 | 0;
  $2 = $2 | 0;
  $3 = $3 | 0;
  var i64toi32_i32$1 = 0, i64toi32_i32$0 = 0, $5 = 0, $4 = 0, $11 = Math_fround(0), $6 = Math_fround(0), $7 = Math_fround(0), $8 = 0, $10 = 0, $9 = 0, $150 = 0, wasm2js_f32$0 = Math_fround(0), wasm2js_f32$1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_i32$1 = 0, wasm2js_i32$2 = 0, wasm2js_i32$3 = 0;
  $4 = GOT_data_internal___memory_base;
  $5 = $4 + 1216 | 0;
  i64toi32_i32$1 = $5;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 180 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 184 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 168 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 172 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 156 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 160 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 148 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 152 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 140 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 144 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 132 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 136 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 124 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 128 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 116 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 120 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 108 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 112 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 100 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 104 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 92 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 96 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 80 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 84 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 72 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 76 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 64 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 68 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 48 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 52 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 40 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 44 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 24 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 28 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 12 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 16 | 0) >> 2] = i64toi32_i32$0;
  HEAP32[($4 + 1988 | 0) >> 2] = 0;
  HEAP32[($4 + 1984 | 0) >> 2] = 0;
  $6 = $1 ? Math_fround(3.200000047683716) : Math_fround(-5.199999809265137);
  HEAPF32[i64toi32_i32$1 >> 2] = $6;
  $7 = $1 ? Math_fround(15.600000381469727) : Math_fround(1.2699999809265137);
  HEAPF32[(i64toi32_i32$1 + 4 | 0) >> 2] = $7;
  HEAP32[(i64toi32_i32$1 + 88 | 0) >> 2] = -1082130432;
  HEAP32[(i64toi32_i32$1 + 8 | 0) >> 2] = 1059984507;
  i64toi32_i32$0 = -1082130432;
  HEAP32[(i64toi32_i32$1 + 56 | 0) >> 2] = -1082130432;
  HEAP32[(i64toi32_i32$1 + 60 | 0) >> 2] = i64toi32_i32$0;
  HEAP32[(i64toi32_i32$1 + 36 | 0) >> 2] = 1077936128;
  HEAPF32[(i64toi32_i32$1 + 20 | 0) >> 2] = Math_fround(($1 ? 3 : 0) >>> 0);
  HEAPF32[(i64toi32_i32$1 + 164 | 0) >> 2] = Math_fround($1 | 0);
  HEAPF32[(i64toi32_i32$1 + 32 | 0) >> 2] = Math_fround(($1 ? $2 : 0) | 0);
  HEAPF32[(i64toi32_i32$1 + 176 | 0) >> 2] = Math_fround($3 | 0);
  HEAP32[($4 + 1980 | 0) >> 2] = 1;
  $5 = $4 + 1408 | 0;
  i64toi32_i32$1 = $5;
  i64toi32_i32$0 = 1076510065;
  HEAP32[i64toi32_i32$1 >> 2] = -1066192077;
  HEAP32[(i64toi32_i32$1 + 4 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 8 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 12 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 1076258406;
  HEAP32[(i64toi32_i32$1 + 16 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 20 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 1065353216;
  HEAP32[(i64toi32_i32$1 + 24 | 0) >> 2] = 1079949394;
  HEAP32[(i64toi32_i32$1 + 28 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 32 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 36 | 0) >> 2] = i64toi32_i32$0;
  block : {
   if (!$1) {
    break block
   }
   $5 = GOT_data_internal___memory_base;
   $1 = $5 + 1408 | 0;
   HEAP32[($1 + 12 | 0) >> 2] = 1065353216;
   HEAP32[($1 + 32 | 0) >> 2] = 1065353216;
   HEAP32[(($5 + 1216 | 0) + 96 | 0) >> 2] = 1073741824;
  }
  $4 = GOT_data_internal___memory_base + 1024 | 0;
  $2 = 0;
  $5 = 0;
  label : while (1) {
   $8 = GOT_data_internal___memory_base;
   $1 = ($8 + 1408 | 0) + $2 | 0;
   HEAP32[($1 + 52 | 0) >> 2] = 0;
   $9 = (($5 & 255 | 0) >>> 0) / (5 >>> 0) | 0;
   $10 = $9 + 1 | 0;
   HEAPF32[($1 + 56 | 0) >> 2] = Math_fround($10 >>> 0);
   $3 = Math_imul($0, -1354167659) + -775096599 | 0;
   HEAPF32[($1 + 44 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($4 + 4 | 0) >> 2]) + Math_fround(Math_fround(Math_fround(Math_fround(($3 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) + Math_fround(-.5)) * Math_fround(.7699999809265137)));
   HEAPF32[($1 + 40 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[$4 >> 2]) + Math_fround(Math_fround(Math_fround(Math_fround(((Math_imul($0, 389569705) + 1196435762 | 0) >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) + Math_fround(-.5)) * Math_fround(.8899999856948853)));
   $10 = $5 >>> 0 < 5 >>> 0 ? 2 : ($10 | 0) == (2 | 0) ? 4 : 5;
   $8 = $8 + 1152 | 0;
   block2 : {
    block1 : {
     $11 = Math_fround(Math_fround(Math_fround(((Math_imul($0, 1664525) + 1013904223 | 0) >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround(6.0));
     if (!(Math_fround(Math_abs($11)) < Math_fround(2147483648.0))) {
      break block1
     }
     $0 = ~~$11;
     break block2;
    }
    $0 = -2147483648;
   }
   $150 = $1 + 48 | 0;
   $1 = ($5 - Math_imul($9, 5) | 0) & 255 | 0;
   HEAPF32[$150 >> 2] = (wasm2js_f32$0 = Math_fround(3.0), wasm2js_f32$1 = Math_fround((wasm2js_i32$1 = HEAP32[($8 + ($0 << 2 | 0) | 0) >> 2] | 0, wasm2js_i32$2 = $10, wasm2js_i32$3 = $1, wasm2js_i32$3 ? wasm2js_i32$1 : wasm2js_i32$2) | 0), wasm2js_i32$0 = ($1 | 0) == (2 | 0), wasm2js_i32$0 ? wasm2js_f32$0 : wasm2js_f32$1);
   $4 = $4 + 8 | 0;
   $5 = $5 + 1 | 0;
   $0 = $3;
   $2 = $2 + 20 | 0;
   if (($2 | 0) != (300 | 0)) {
    continue label
   }
   break label;
  };
  $0 = GOT_data_internal___memory_base;
  $1 = $0 + 1408 | 0;
  block4 : {
   block3 : {
    $11 = Math_fround(Math_fround(Math_fround(((Math_imul($3, 1664525) + 1013904223 | 0) >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround(3.0));
    if (!(Math_fround(Math_abs($11)) < Math_fround(2147483648.0))) {
     break block3
    }
    $4 = ~~$11;
    break block4;
   }
   $4 = -2147483648;
  }
  HEAP32[((Math_imul($4, 20) + $1 | 0) + 88 | 0) >> 2] = 1092616192;
  block6 : {
   block5 : {
    $11 = Math_fround(Math_fround(Math_fround(((Math_imul($3, 389569705) + 1196435762 | 0) >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround(3.0));
    if (!(Math_fround(Math_abs($11)) < Math_fround(2147483648.0))) {
     break block5
    }
    $4 = ~~$11;
    break block6;
   }
   $4 = -2147483648;
  }
  HEAP32[((Math_imul($4, 20) + $1 | 0) + 188 | 0) >> 2] = 1092616192;
  block8 : {
   block7 : {
    $11 = Math_fround(Math_fround(Math_fround(((Math_imul($3, -1354167659) + -775096599 | 0) >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround(3.0));
    if (!(Math_fround(Math_abs($11)) < Math_fround(2147483648.0))) {
     break block7
    }
    $4 = ~~$11;
    break block8;
   }
   $4 = -2147483648;
  }
  HEAP32[((Math_imul($4, 20) + $1 | 0) + 288 | 0) >> 2] = 1092616192;
  HEAP32[($0 + 1980 | 0) >> 2] = $5 + 3 | 0;
  $5 = $0 + 1920 | 0;
  HEAP32[($5 + 56 | 0) >> 2] = 0;
  i64toi32_i32$1 = $5;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 48 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 52 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 40 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 44 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 32 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 36 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 24 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 28 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 16 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 20 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 8 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 12 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[i64toi32_i32$1 >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 4 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$1 = $0 + 1216 | 0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 64 | 0) >> 2] = 1083451638;
  HEAP32[(i64toi32_i32$1 + 68 | 0) >> 2] = i64toi32_i32$0;
  $5 = $1 + $2 | 0;
  HEAP32[($5 + 56 | 0) >> 2] = 1082130432;
  i64toi32_i32$1 = $5 + 48 | 0;
  i64toi32_i32$0 = 0;
  HEAP32[i64toi32_i32$1 >> 2] = 1086324736;
  HEAP32[(i64toi32_i32$1 + 4 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$1 = $5 + 40 | 0;
  i64toi32_i32$0 = 1116346778;
  HEAP32[i64toi32_i32$1 >> 2] = 1082759578;
  HEAP32[(i64toi32_i32$1 + 4 | 0) >> 2] = i64toi32_i32$0;
  $1 = -1024;
  label1 : while (1) {
   $5 = (GOT_data_internal___memory_base + 2e3 | 0) + $1 | 0;
   HEAPF32[($5 + 1052 | 0) >> 2] = $7;
   HEAPF32[($5 + 1048 | 0) >> 2] = $6;
   HEAPF32[($5 + 1044 | 0) >> 2] = $7;
   HEAPF32[($5 + 1040 | 0) >> 2] = $6;
   HEAPF32[($5 + 1036 | 0) >> 2] = $7;
   HEAPF32[($5 + 1032 | 0) >> 2] = $6;
   HEAPF32[($5 + 1028 | 0) >> 2] = $7;
   HEAPF32[($5 + 1024 | 0) >> 2] = $6;
   $1 = $1 + 32 | 0;
   if ($1) {
    continue label1
   }
   break label1;
  };
  $5 = GOT_data_internal___memory_base;
  $1 = $5 + 1216 | 0;
  HEAPF32[($1 + 148 | 0) >> 2] = Math_fround($7 + Math_fround(.3499999940395355));
  HEAPF32[($1 + 144 | 0) >> 2] = Math_fround($6 + Math_fround(-.7799999713897705));
  HEAP32[($5 + 3024 | 0) >> 2] = 0;
 }
 
 function choose($0) {
  $0 = $0 | 0;
  var $1 = Math_fround(0), i64toi32_i32$0 = 0, $2 = 0;
  block3 : {
   block2 : {
    block : {
     $1 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 20 | 0) >> 2]);
     if ($1 != Math_fround(7.0)) {
      break block
     }
     $2 = GOT_data_internal___memory_base + 1216 | 0;
     HEAP32[($2 + 100 | 0) >> 2] = 0;
     HEAP32[($2 + 20 | 0) >> 2] = 1073741824;
     block1 : {
      if ($0) {
       break block1
      }
      $1 = Math_fround(11.0);
      break block2;
     }
     $0 = GOT_data_internal___memory_base + 1216 | 0;
     HEAP32[($0 + 140 | 0) >> 2] = 0;
     HEAP32[($0 + 24 | 0) >> 2] = 1120403456;
     i64toi32_i32$0 = 1065353216;
     HEAP32[($0 + 72 | 0) >> 2] = 1112014848;
     HEAP32[($0 + 76 | 0) >> 2] = i64toi32_i32$0;
     HEAP32[($0 + 80 | 0) >> 2] = 1074161254;
     i64toi32_i32$0 = -1093203395;
     HEAP32[($0 + 64 | 0) >> 2] = 1083451638;
     HEAP32[($0 + 68 | 0) >> 2] = i64toi32_i32$0;
     HEAPF32[($0 + 28 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($0 + 28 | 0) >> 2]) + Math_fround(500.0));
     $1 = Math_fround(3.0);
     break block2;
    }
    if ($1 != Math_fround(8.0)) {
     break block3
    }
    block4 : {
     if (!$0) {
      break block4
     }
     $0 = GOT_data_internal___memory_base + 1216 | 0;
     HEAP32[($0 + 140 | 0) >> 2] = 0;
     i64toi32_i32$0 = 1120403456;
     HEAP32[($0 + 20 | 0) >> 2] = 1082130432;
     HEAP32[($0 + 24 | 0) >> 2] = i64toi32_i32$0;
     i64toi32_i32$0 = 1065353216;
     HEAP32[($0 + 72 | 0) >> 2] = 1112014848;
     HEAP32[($0 + 76 | 0) >> 2] = i64toi32_i32$0;
     HEAP32[($0 + 80 | 0) >> 2] = 1074161254;
     HEAPF32[($0 + 28 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($0 + 28 | 0) >> 2]) + Math_fround(1.0e3));
     HEAPF32[($0 + 68 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($0 + 4 | 0) >> 2]) + Math_fround(-3.509999990463257));
     $1 = Math_fround(HEAPF32[$0 >> 2]);
     $1 = Math_fround($1 + ($1 > Math_fround(0.0) ? Math_fround(-3.7699999809265137) : Math_fround(3.7699999809265137)));
     $1 = $1 < Math_fround(7.0) ? $1 : Math_fround(7.0);
     HEAPF32[($0 + 64 | 0) >> 2] = $1 < Math_fround(-7.0) ? Math_fround(-7.0) : $1;
     $1 = Math_fround(3.0);
     break block2;
    }
    $2 = GOT_data_internal___memory_base;
    $0 = $2 + 1216 | 0;
    HEAP32[($0 + 100 | 0) >> 2] = 0;
    HEAP32[($0 + 76 | 0) >> 2] = 0;
    HEAP32[($0 + 20 | 0) >> 2] = 1084227584;
    $1 = Math_fround(HEAPF32[($0 + 28 | 0) >> 2]);
    HEAP32[($0 + 28 | 0) >> 2] = 0;
    HEAPF32[($0 + 32 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($0 + 32 | 0) >> 2]) + (Math_fround(HEAPF32[($0 + 96 | 0) >> 2]) == Math_fround(HEAP32[($2 + 1980 | 0) >> 2] | 0 | 0) ? Math_fround($1 + Math_fround(1.0e3)) : $1));
    $1 = Math_fround(6.0);
   }
   $0 = GOT_data_internal___memory_base + 1216 | 0;
   HEAPF32[($0 + 104 | 0) >> 2] = $1;
   HEAPF32[($0 + 160 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($0 + 160 | 0) >> 2]) + Math_fround(1.0));
  }
 }
 
 function finish__() {
  var $1 = 0, $0 = 0, $2 = Math_fround(0);
  $0 = GOT_data_internal___memory_base;
  $1 = $0 + 1216 | 0;
  HEAP32[($1 + 100 | 0) >> 2] = 0;
  HEAP32[($1 + 104 | 0) >> 2] = 1086324736;
  HEAP32[($1 + 76 | 0) >> 2] = 0;
  HEAP32[($1 + 20 | 0) >> 2] = 1084227584;
  $2 = Math_fround(HEAPF32[($1 + 28 | 0) >> 2]);
  HEAP32[($1 + 28 | 0) >> 2] = 0;
  HEAPF32[($1 + 160 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($1 + 160 | 0) >> 2]) + Math_fround(1.0));
  HEAPF32[($1 + 32 | 0) >> 2] = Math_fround((Math_fround(HEAPF32[($1 + 96 | 0) >> 2]) == Math_fround(HEAP32[($0 + 1980 | 0) >> 2] | 0 | 0) ? Math_fround($2 + Math_fround(1.0e3)) : $2) + Math_fround(HEAPF32[($1 + 32 | 0) >> 2]));
 }
 
 function step($0, $1, $2, $3) {
  $0 = Math_fround($0);
  $1 = Math_fround($1);
  $2 = Math_fround($2);
  $3 = $3 | 0;
  var $7 = 0, $6 = 0, $9 = Math_fround(0), $16 = Math_fround(0), $18 = Math_fround(0), $15 = Math_fround(0), $12 = Math_fround(0), $4 = Math_fround(0), $17 = Math_fround(0), $20 = 0, $19 = Math_fround(0), $5 = 0, $10 = Math_fround(0), $13 = Math_fround(0), $14 = 0, $11 = Math_fround(0), i64toi32_i32$0 = 0, $8 = Math_fround(0), $21 = Math_fround(0), $22 = 0, $23 = 0, $142 = Math_fround(0), $174 = Math_fround(0), $213 = Math_fround(0), $344 = 0, $347 = Math_fround(0), $355 = Math_fround(0), $365 = Math_fround(0), $502 = 0, $528 = Math_fround(0), $615 = 0, $627 = Math_fround(0), $781 = Math_fround(0), $1148 = Math_fround(0), $1198 = Math_fround(0), $1277 = Math_fround(0), $1289 = Math_fround(0), $1490 = Math_fround(0), $1589 = Math_fround(0);
  block1 : {
   block : {
    $4 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 20 | 0) >> 2]);
    if (!(Math_fround(Math_abs($4)) < Math_fround(2147483648.0))) {
     break block
    }
    $5 = ~~$4;
    break block1;
   }
   $5 = -2147483648;
  }
  block2 : {
   if (($5 | 0) > (4 | 0)) {
    break block2
   }
   $6 = GOT_data_internal___memory_base;
   $7 = $6 + 1216 | 0;
   HEAP32[($7 + 56 | 0) >> 2] = -1082130432;
   $0 = $0 < Math_fround(.03500000014901161) ? $0 : Math_fround(.03500000014901161);
   $0 = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
   $8 = Math_fround($0 + Math_fround(HEAPF32[($7 + 52 | 0) >> 2]));
   HEAPF32[($7 + 52 | 0) >> 2] = $8;
   HEAPF32[($7 + 112 | 0) >> 2] = Math_fround($0 + Math_fround(HEAPF32[($7 + 112 | 0) >> 2]));
   $9 = Math_fround(Math_fround(HEAPF32[($7 + 44 | 0) >> 2]) - $0);
   $10 = $9 < Math_fround(0.0) ? Math_fround(0.0) : $9;
   HEAPF32[($7 + 44 | 0) >> 2] = $10;
   $9 = Math_fround(Math_fround(HEAPF32[($7 + 40 | 0) >> 2]) - $0);
   $11 = $9 < Math_fround(0.0) ? Math_fround(0.0) : $9;
   HEAPF32[($7 + 40 | 0) >> 2] = $11;
   $9 = Math_fround(Math_fround(HEAPF32[($7 + 120 | 0) >> 2]) - $0);
   $12 = $9 < Math_fround(0.0) ? Math_fround(0.0) : $9;
   HEAPF32[($7 + 120 | 0) >> 2] = $12;
   $9 = Math_fround(Math_fround(HEAPF32[($7 + 80 | 0) >> 2]) - $0);
   $13 = $9 < Math_fround(0.0) ? Math_fround(0.0) : $9;
   HEAPF32[($7 + 80 | 0) >> 2] = $13;
   $9 = Math_fround(Math_fround(HEAPF32[($7 + 84 | 0) >> 2]) - $0);
   HEAPF32[($7 + 84 | 0) >> 2] = $9 < Math_fround(0.0) ? Math_fround(0.0) : $9;
   $9 = Math_fround(Math_fround(HEAPF32[($7 + 100 | 0) >> 2]) - $0);
   HEAPF32[($7 + 100 | 0) >> 2] = $9 < Math_fround(0.0) ? Math_fround(0.0) : $9;
   block4 : {
    block3 : {
     $14 = HEAP32[($6 + 1980 | 0) >> 2] | 0;
     if (($14 | 0) >= (1 | 0)) {
      break block3
     }
     $15 = Math_fround(-1.0);
     break block4;
    }
    $7 = GOT_data_internal___memory_base;
    $6 = $7 + 1216 | 0;
    $16 = Math_fround(HEAPF32[($6 + 4 | 0) >> 2]);
    $17 = Math_fround(HEAPF32[$6 >> 2]);
    $9 = Math_fround(2.369999885559082);
    $15 = Math_fround(-1.0);
    block5 : {
     if (Math_fround(HEAPF32[(($7 + 1408 | 0) + 12 | 0) >> 2]) != Math_fround(0.0)) {
      break block5
     }
     if ($4 == Math_fround(1.0)) {
      break block5
     }
     $9 = Math_fround(2.369999885559082);
     $7 = GOT_data_internal___memory_base + 1408 | 0;
     $18 = Math_fround($16 - Math_fround(HEAPF32[($7 + 4 | 0) >> 2]));
     $142 = Math_fround($18 * $18);
     $18 = Math_fround($17 - Math_fround(HEAPF32[$7 >> 2]));
     $18 = Math_fround(Math_sqrt(Math_fround($142 + Math_fround($18 * $18))));
     if (!($18 < Math_fround(2.369999885559082))) {
      break block5
     }
     HEAP32[((GOT_data_internal___memory_base + 1216 | 0) + 56 | 0) >> 2] = 0;
     $15 = Math_fround(0.0);
     $9 = $18;
    }
    if (($14 | 0) == (1 | 0)) {
     break block4
    }
    block6 : {
     if (Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1408 | 0) + 32 | 0) >> 2]) != Math_fround(0.0)) {
      break block6
     }
     if ($4 == Math_fround(0.0)) {
      break block6
     }
     $7 = GOT_data_internal___memory_base + 1408 | 0;
     $18 = Math_fround($16 - Math_fround(HEAPF32[($7 + 24 | 0) >> 2]));
     $174 = Math_fround($18 * $18);
     $18 = Math_fround($17 - Math_fround(HEAPF32[($7 + 20 | 0) >> 2]));
     $18 = Math_fround(Math_sqrt(Math_fround($174 + Math_fround($18 * $18))));
     if (!($18 < $9)) {
      break block6
     }
     HEAP32[((GOT_data_internal___memory_base + 1216 | 0) + 56 | 0) >> 2] = 1065353216;
     $15 = Math_fround(1.0);
     $9 = $18;
    }
    $6 = 2;
    if (($14 | 0) == (2 | 0)) {
     break block4
    }
    $7 = (GOT_data_internal___memory_base + 1408 | 0) + 40 | 0;
    label : while (1) {
     block7 : {
      if (Math_fround(HEAPF32[($7 + 12 | 0) >> 2]) != Math_fround(0.0)) {
       break block7
      }
      if ($4 != Math_fround(3.0)) {
       break block7
      }
      if ($4 == Math_fround(1.0)) {
       break block7
      }
      if ($4 == Math_fround(0.0)) {
       break block7
      }
      $18 = Math_fround($16 - Math_fround(HEAPF32[($7 + 4 | 0) >> 2]));
      $213 = Math_fround($18 * $18);
      $18 = Math_fround($17 - Math_fround(HEAPF32[$7 >> 2]));
      $18 = Math_fround(Math_sqrt(Math_fround($213 + Math_fround($18 * $18))));
      if (!($18 < $9)) {
       break block7
      }
      $15 = Math_fround($6 >>> 0);
      HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 56 | 0) >> 2] = $15;
      $9 = $18;
     }
     $7 = $7 + 20 | 0;
     $6 = $6 + 1 | 0;
     if (($14 | 0) != ($6 | 0)) {
      continue label
     }
     break label;
    };
   }
   block8 : {
    $17 = Math_fround(Math_sqrt(Math_fround(Math_fround($1 * $1) + Math_fround($2 * $2))));
    if (!($17 > Math_fround(1.0))) {
     break block8
    }
    $2 = Math_fround($2 / $17);
    $1 = Math_fround($1 / $17);
   }
   $16 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 48 | 0) >> 2]);
   block9 : {
    if (!($3 & 2 | 0)) {
     break block9
    }
    if ($12 != Math_fround(0.0)) {
     break block9
    }
    if ($16 != Math_fround(0.0)) {
     break block9
    }
    $7 = GOT_data_internal___memory_base + 1216 | 0;
    HEAP32[($7 + 120 | 0) >> 2] = 1074454856;
    HEAP32[($7 + 40 | 0) >> 2] = 1048743772;
    HEAP32[($7 + 104 | 0) >> 2] = 1091567616;
    HEAPF32[($7 + 160 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($7 + 160 | 0) >> 2]) + Math_fround(1.0));
    $11 = Math_fround(.2549999952316284);
   }
   block25 : {
    block20 : {
     block17 : {
      block12 : {
       block11 : {
        block10 : {
         if (!($3 & 4 | 0)) {
          break block10
         }
         if ($10 != Math_fround(0.0)) {
          break block10
         }
         if ($16 != Math_fround(0.0)) {
          break block10
         }
         $7 = GOT_data_internal___memory_base + 1216 | 0;
         HEAP32[($7 + 104 | 0) >> 2] = 1090519040;
         HEAP32[($7 + 44 | 0) >> 2] = 1060135502;
         $9 = Math_fround(HEAPF32[($7 + 160 | 0) >> 2]);
         $10 = Math_fround(.6890000104904175);
         break block11;
        }
        if (!($3 & 1 | 0)) {
         break block12
        }
        if ($16 != Math_fround(0.0)) {
         break block12
        }
        if ($10 != Math_fround(0.0)) {
         break block12
        }
        block14 : {
         block13 : {
          if (!(Math_fround(Math_abs($15)) < Math_fround(2147483648.0))) {
           break block13
          }
          $7 = ~~$15;
          break block14;
         }
         $7 = -2147483648;
        }
        block15 : {
         if (($7 | 0) > (-1 | 0)) {
          break block15
         }
         $7 = GOT_data_internal___memory_base + 1216 | 0;
         HEAP32[($7 + 104 | 0) >> 2] = 1094713344;
         $9 = Math_fround(HEAPF32[($7 + 160 | 0) >> 2]);
         break block11;
        }
        block16 : {
         if (Math_fround(HEAPF32[(((GOT_data_internal___memory_base + 1408 | 0) + Math_imul($7, 20) | 0) + 8 | 0) >> 2]) == Math_fround(6.0)) {
          break block16
         }
         $9 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 160 | 0) >> 2]);
         break block17;
        }
        block19 : {
         block18 : {
          $6 = GOT_data_internal___memory_base + 1216 | 0;
          $9 = Math_fround(HEAPF32[($6 + 92 | 0) >> 2]);
          if (!(Math_fround(Math_abs($9)) < Math_fround(2147483648.0))) {
           break block18
          }
          $3 = ~~$9;
          break block19;
         }
         $3 = -2147483648;
        }
        $9 = Math_fround(HEAPF32[($6 + 160 | 0) >> 2]);
        if (($3 | 0) == (7 | 0)) {
         break block17
        }
        HEAP32[((GOT_data_internal___memory_base + 1216 | 0) + 104 | 0) >> 2] = 1092616192;
       }
       HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 160 | 0) >> 2] = Math_fround($9 + Math_fround(1.0));
      }
      if ($16 > Math_fround(0.0)) {
       break block20
      }
      $7 = GOT_data_internal___memory_base;
      $6 = $7 + 1988 | 0;
      $344 = $6;
      $9 = Math_fround(HEAPF32[$6 >> 2]);
      $347 = $9;
      $18 = $11 > Math_fround(0.0) ? Math_fround(11.550000190734863) : Math_fround(5.25);
      $355 = Math_fround(Math_fround($1 * $18) - $9);
      $6 = $7 + 1216 | 0;
      $15 = Math_fround(HEAPF32[$6 >> 2]);
      $9 = Math_fround($15 * Math_fround(.8960000276565552));
      $365 = Math_fround($9 * $9);
      $16 = Math_fround(HEAPF32[($6 + 4 | 0) >> 2]);
      $9 = Math_fround(Math_fround($16 + Math_fround(-45.0)) * Math_fround(1.1699999570846558));
      $9 = Math_fround($0 * (Math_fround($365 + Math_fround($9 * $9)) < Math_fround(67.0) ? Math_fround(5.300000190734863) : Math_fround(19.0)));
      $9 = $9 > Math_fround(1.0) ? Math_fround(1.0) : $9;
      $12 = Math_fround($347 + Math_fround($355 * $9));
      HEAPF32[$344 >> 2] = $12;
      $7 = $7 + 1984 | 0;
      $19 = Math_fround(HEAPF32[$7 >> 2]);
      $9 = Math_fround($19 + Math_fround(Math_fround(Math_fround($2 * $18) - $19) * $9));
      HEAPF32[$7 >> 2] = $9;
      $18 = Math_fround($0 * $9);
      $9 = Math_fround($15 + Math_fround($0 * $12));
      block21 : {
       if (!($2 > Math_fround(.30000001192092896))) {
        break block21
       }
       if (($5 | 0) != (2 | 0)) {
        break block21
       }
       if (!($16 > Math_fround(5.630000114440918))) {
        break block21
       }
       if (!($16 < Math_fround(7.0))) {
        break block21
       }
       if (!(($1 < Math_fround(0.0) ? Math_fround(-$1) : $1) < Math_fround(.4000000059604645))) {
        break block21
       }
       $12 = Math_fround($15 + Math_fround(-1.7999999523162842));
       if (!(($12 < Math_fround(0.0) ? Math_fround(-$12) : $12) < Math_fround(2.0999999046325684))) {
        break block21
       }
       $12 = Math_fround($0 * Math_fround(7.0));
       $9 = Math_fround($9 + Math_fround(($12 > Math_fround(1.0) ? Math_fround(1.0) : $12) * Math_fround(Math_fround(1.7999999523162842) - $9)));
      }
      $12 = Math_fround($16 + $18);
      $18 = $15;
      block22 : {
       if (blocked_float__float_(Math_fround($9), Math_fround($16)) | 0) {
        break block22
       }
       HEAPF32[(GOT_data_internal___memory_base + 1216 | 0) >> 2] = $9;
       $18 = $9;
      }
      $9 = $16;
      block23 : {
       if (blocked_float__float_(Math_fround($18), Math_fround($12)) | 0) {
        break block23
       }
       HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 4 | 0) >> 2] = $12;
       $9 = $12;
      }
      $7 = GOT_data_internal___memory_base + 1216 | 0;
      $15 = Math_fround($18 - $15);
      $16 = Math_fround($9 - $16);
      $15 = Math_fround(Math_sqrt(Math_fround(Math_fround($15 * $15) + Math_fround($16 * $16))));
      $16 = Math_fround($15 / ($0 > Math_fround(9.999999747378752e-05) ? $0 : Math_fround(9.999999747378752e-05)));
      HEAPF32[($7 + 16 | 0) >> 2] = $16;
      HEAPF32[($7 + 12 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($7 + 12 | 0) >> 2]) + $15);
      block24 : {
       if (!($17 > Math_fround(.11999999731779099))) {
        break block24
       }
       $7 = GOT_data_internal___memory_base + 1216 | 0;
       $502 = $7;
       $17 = Math_fround(HEAPF32[($7 + 8 | 0) >> 2]);
       $15 = Math_fround($0 * Math_fround(-13.0));
       $7 = $1 < Math_fround(0.0);
       $1 = $7 ? Math_fround(-$1) : $1;
       $6 = $2 < Math_fround(0.0);
       $2 = $6 ? Math_fround(-$2) : $2;
       $528 = $1 < $2 ? $1 : $2;
       $3 = $1 > $2;
       $1 = $3 ? $1 : $2;
       $1 = Math_fround($528 / ($1 < Math_fround(9.999999747378752e-05) ? Math_fround(9.999999747378752e-05) : $1));
       $1 = Math_fround($1 * Math_fround(Math_fround(Math_fround($1 * Math_fround($1 * Math_fround(-.2879999876022339))) + Math_fround(.9950000047683716)) + Math_fround($1 * Math_fround($1 * Math_fround($1 * Math_fround($1 * Math_fround(.07800000160932541)))))));
       $1 = $3 ? Math_fround(Math_fround(1.570796251296997) - $1) : $1;
       $1 = $6 ? Math_fround(Math_fround(3.1415929794311523) - $1) : $1;
       $1 = Math_fround(($7 ? Math_fround(-$1) : $1) - $17);
       $1 = $1 > Math_fround(3.141590118408203) ? Math_fround($1 + Math_fround(-6.283185005187988)) : $1;
       $1 = $1 < Math_fround(-3.141590118408203) ? Math_fround($1 + Math_fround(6.283185005187988)) : $1;
       $2 = Math_fround($0 * Math_fround(13.0));
       $1 = $1 < $2 ? $1 : $2;
       $1 = Math_fround($17 + ($1 < $15 ? $15 : $1));
       $1 = $1 > Math_fround(3.1415929794311523) ? Math_fround($1 + Math_fround(-6.283185005187988)) : $1;
       HEAPF32[($502 + 8 | 0) >> 2] = $1 < Math_fround(-3.1415929794311523) ? Math_fround($1 + Math_fround(6.283185005187988)) : $1;
      }
      $7 = GOT_data_internal___memory_base;
      $615 = $7 + 2e3 | 0;
      $7 = HEAP32[($7 + 3024 | 0) >> 2] | 0;
      $6 = $615 + ($7 << 3 | 0) | 0;
      $1 = Math_fround($18 - Math_fround(HEAPF32[$6 >> 2]));
      $627 = Math_fround($1 * $1);
      $1 = Math_fround($9 - Math_fround(HEAPF32[($6 + 4 | 0) >> 2]));
      if (!(Math_fround(Math_sqrt(Math_fround($627 + Math_fround($1 * $1)))) > Math_fround(.12800000607967377))) {
       break block25
      }
      $6 = GOT_data_internal___memory_base;
      $7 = ($7 + 1 | 0) & 127 | 0;
      HEAP32[($6 + 3024 | 0) >> 2] = $7;
      $6 = ($6 + 2e3 | 0) + ($7 << 3 | 0) | 0;
      HEAPF32[($6 + 4 | 0) >> 2] = $9;
      HEAPF32[$6 >> 2] = $18;
      break block25;
     }
     $6 = GOT_data_internal___memory_base + 1216 | 0;
     HEAPF32[($6 + 60 | 0) >> 2] = Math_fround($7 >>> 0);
     HEAP32[($6 + 48 | 0) >> 2] = 1059313418;
     HEAPF32[($6 + 160 | 0) >> 2] = Math_fround($9 + Math_fround(1.0));
     HEAP32[($6 + 104 | 0) >> 2] = 1065353216;
     HEAP32[($6 + 16 | 0) >> 2] = 0;
     $16 = Math_fround(.6399999856948853);
    }
    $7 = GOT_data_internal___memory_base;
    $20 = $7 + 1408 | 0;
    block27 : {
     block26 : {
      $6 = $7 + 1216 | 0;
      $1 = Math_fround(HEAPF32[($6 + 60 | 0) >> 2]);
      if (!(Math_fround(Math_abs($1)) < Math_fround(2147483648.0))) {
       break block26
      }
      $3 = ~~$1;
      break block27;
     }
     $3 = -2147483648;
    }
    $7 = $20 + Math_imul($3, 20) | 0;
    $9 = Math_fround(HEAPF32[($6 + 4 | 0) >> 2]);
    $2 = Math_fround(Math_fround(HEAPF32[($7 + 4 | 0) >> 2]) - $9);
    block29 : {
     block28 : {
      $19 = Math_fround(HEAPF32[$7 >> 2]);
      $18 = Math_fround(HEAPF32[$6 >> 2]);
      $1 = Math_fround($19 - $18);
      $17 = Math_fround(-$1);
      $12 = $1 < Math_fround(0.0) ? $17 : $1;
      if ($12 < Math_fround(1.5299999713897705)) {
       break block28
      }
      $15 = Math_fround(-$2);
      break block29;
     }
     $15 = Math_fround(-$2);
     if (!(($2 < Math_fround(0.0) ? $15 : $2) < Math_fround(1.5800000429153442))) {
      break block29
     }
     $12 = Math_fround(Math_fround(1.5299999713897705) - $12);
     $21 = Math_fround($0 * Math_fround(5.599999904632568));
     $12 = $12 < $21 ? $12 : $21;
     $12 = Math_fround($18 - ($1 >= Math_fround(0.0) ? $12 : Math_fround(-$12)));
     if (blocked_float__float_(Math_fround($12), Math_fround($9)) | 0) {
      break block29
     }
     HEAPF32[(GOT_data_internal___memory_base + 1216 | 0) >> 2] = $12;
     $1 = Math_fround($19 - $12);
     $17 = Math_fround(-$1);
     $18 = $12;
    }
    $6 = GOT_data_internal___memory_base + 1216 | 0;
    $16 = Math_fround($16 - $0);
    $16 = $16 < Math_fround(0.0) ? Math_fround(0.0) : $16;
    HEAPF32[($6 + 48 | 0) >> 2] = $16;
    $12 = Math_fround(HEAPF32[($6 + 8 | 0) >> 2]);
    $19 = Math_fround($0 * Math_fround(-13.0));
    $20 = $1 < Math_fround(0.0);
    $1 = $20 ? $17 : $1;
    $22 = $2 < Math_fround(0.0);
    $2 = $22 ? $15 : $2;
    $781 = $1 < $2 ? $1 : $2;
    $23 = $1 > $2;
    $1 = $23 ? $1 : $2;
    $1 = Math_fround($781 / ($1 < Math_fround(9.999999747378752e-05) ? Math_fround(9.999999747378752e-05) : $1));
    $1 = Math_fround($1 * Math_fround(Math_fround(Math_fround($1 * Math_fround($1 * Math_fround(-.2879999876022339))) + Math_fround(.9950000047683716)) + Math_fround($1 * Math_fround($1 * Math_fround($1 * Math_fround($1 * Math_fround(.07800000160932541)))))));
    $1 = $23 ? Math_fround(Math_fround(1.570796251296997) - $1) : $1;
    $1 = $22 ? Math_fround(Math_fround(3.1415929794311523) - $1) : $1;
    $1 = Math_fround(($20 ? Math_fround(-$1) : $1) - $12);
    $1 = $1 > Math_fround(3.141590118408203) ? Math_fround($1 + Math_fround(-6.283185005187988)) : $1;
    $1 = $1 < Math_fround(-3.141590118408203) ? Math_fround($1 + Math_fround(6.283185005187988)) : $1;
    $2 = Math_fround($0 * Math_fround(13.0));
    $1 = $1 < $2 ? $1 : $2;
    $1 = Math_fround($12 + ($1 < $19 ? $19 : $1));
    $1 = $1 > Math_fround(3.1415929794311523) ? Math_fround($1 + Math_fround(-6.283185005187988)) : $1;
    HEAPF32[($6 + 8 | 0) >> 2] = $1 < Math_fround(-3.1415929794311523) ? Math_fround($1 + Math_fround(6.283185005187988)) : $1;
    block53 : {
     block30 : {
      if (!($16 <= Math_fround(.3190000057220459))) {
       break block30
      }
      if (Math_fround(HEAPF32[($7 + 12 | 0) >> 2]) != Math_fround(0.0)) {
       break block30
      }
      HEAP32[($7 + 12 | 0) >> 2] = 1065353216;
      $6 = GOT_data_internal___memory_base + 1216 | 0;
      HEAPF32[($6 + 88 | 0) >> 2] = Math_fround($3 | 0);
      HEAP32[($6 + 84 | 0) >> 2] = 1074161254;
      HEAP32[($6 + 172 | 0) >> 2] = 0;
      HEAPF32[($6 + 96 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($6 + 96 | 0) >> 2]) + Math_fround(1.0));
      $2 = Math_fround(HEAPF32[($7 + 16 | 0) >> 2]);
      $3 = $2 != Math_fround(0.0);
      $1 = Math_fround(HEAPF32[($6 + 24 | 0) >> 2]);
      block32 : {
       block31 : {
        $16 = Math_fround(HEAPF32[($7 + 8 | 0) >> 2]);
        if (!(Math_fround(Math_abs($16)) < Math_fround(2147483648.0))) {
         break block31
        }
        $7 = ~~$16;
        break block32;
       }
       $7 = -2147483648;
      }
      block34 : {
       block33 : {
        if ($3) {
         break block33
        }
        $16 = Math_fround($1 + Math_fround(32.0));
        $17 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 116 | 0) >> 2]);
        break block34;
       }
       $17 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 116 | 0) >> 2]);
       $1 = Math_fround($1 + ($17 > Math_fround(0.0) ? Math_fround(6.0) : Math_fround(16.0)));
       $16 = $1 > Math_fround(100.0) ? Math_fround(100.0) : $1;
      }
      HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 24 | 0) >> 2] = $16;
      $1 = Math_fround(0.0);
      block35 : {
       if (!($17 > Math_fround(0.0))) {
        break block35
       }
       HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 116 | 0) >> 2] = Math_fround($17 + Math_fround(-1.0));
      }
      block47 : {
       block42 : {
        switch ($7 | 0) {
        case 0:
         $7 = GOT_data_internal___memory_base + 1216 | 0;
         HEAP32[($7 + 164 | 0) >> 2] = 1065353216;
         HEAP32[($7 + 20 | 0) >> 2] = 1065353216;
         $1 = Math_fround(100.0);
         $4 = Math_fround(1.0);
         break block47;
        case 1:
         HEAP32[((GOT_data_internal___memory_base + 1216 | 0) + 20 | 0) >> 2] = 1088421888;
         $4 = Math_fround(7.0);
         break block47;
        case 2:
         $1 = Math_fround(250.0);
         break block47;
        case 3:
         $1 = Math_fround($16 + Math_fround(-44.0));
         $16 = $1 < Math_fround(0.0) ? Math_fround(0.0) : $1;
         HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 24 | 0) >> 2] = $16;
         $1 = Math_fround(65.0);
         break block47;
        case 4:
         $1 = Math_fround(300.0);
         break block47;
        case 5:
         $1 = Math_fround(200.0);
         break block47;
        case 7:
         $7 = GOT_data_internal___memory_base + 1216 | 0;
         HEAP32[($7 + 116 | 0) >> 2] = 1073741824;
         $1 = Math_fround(Math_fround(HEAPF32[($7 + 36 | 0) >> 2]) + Math_fround(1.0));
         HEAPF32[($7 + 36 | 0) >> 2] = $1 > Math_fround(3.0) ? Math_fround(3.0) : $1;
         $1 = Math_fround(125.0);
         break block47;
        case 8:
         $1 = Math_fround(400.0);
         break block47;
        case 9:
         $1 = Math_fround($16 + Math_fround(17.0));
         $16 = $1 > Math_fround(100.0) ? Math_fround(100.0) : $1;
         HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 24 | 0) >> 2] = $16;
         $1 = Math_fround(160.0);
         break block47;
        case 10:
         HEAP32[((GOT_data_internal___memory_base + 1216 | 0) + 24 | 0) >> 2] = 1120403456;
         $1 = Math_fround(450.0);
         $16 = Math_fround(100.0);
         break block47;
        case 6:
         break block42;
        default:
         break block47;
        };
       }
       HEAP32[((GOT_data_internal___memory_base + 1216 | 0) + 20 | 0) >> 2] = 1090519040;
       $4 = Math_fround(8.0);
      }
      block48 : {
       if (!($2 >= Math_fround(1.0))) {
        break block48
       }
       if (!($2 <= Math_fround(3.0))) {
        break block48
       }
       block50 : {
        block49 : {
         if (!(Math_fround(Math_abs($2)) < Math_fround(2147483648.0))) {
          break block49
         }
         $7 = ~~$2;
         break block50;
        }
        $7 = -2147483648;
       }
       $7 = 1 << ($7 + -1 | 0) | 0;
       block52 : {
        block51 : {
         $6 = GOT_data_internal___memory_base + 1216 | 0;
         $2 = Math_fround(HEAPF32[($6 + 92 | 0) >> 2]);
         if (!(Math_fround(Math_abs($2)) < Math_fround(2147483648.0))) {
          break block51
         }
         $3 = ~~$2;
         break block52;
        }
        $3 = -2147483648;
       }
       HEAPF32[($6 + 92 | 0) >> 2] = Math_fround($7 | $3 | 0 | 0);
      }
      $7 = GOT_data_internal___memory_base + 1216 | 0;
      HEAPF32[($7 + 172 | 0) >> 2] = $1;
      HEAP32[($7 + 104 | 0) >> 2] = 1073741824;
      HEAPF32[($7 + 28 | 0) >> 2] = Math_fround($1 + Math_fround(HEAPF32[($7 + 28 | 0) >> 2]));
      $1 = Math_fround(Math_fround(HEAPF32[($7 + 160 | 0) >> 2]) + Math_fround(1.0));
      HEAPF32[($7 + 160 | 0) >> 2] = $1;
      if ($4 != Math_fround(3.0)) {
       break block30
      }
      if (!($16 >= Math_fround(100.0))) {
       break block30
      }
      if (Math_fround(HEAPF32[($7 + 76 | 0) >> 2]) != Math_fround(0.0)) {
       break block30
      }
      $6 = GOT_data_internal___memory_base;
      $7 = $6 + 1216 | 0;
      HEAP32[($7 + 140 | 0) >> 2] = 0;
      i64toi32_i32$0 = 1065353216;
      HEAP32[($7 + 72 | 0) >> 2] = 1092825907;
      HEAP32[($7 + 76 | 0) >> 2] = i64toi32_i32$0;
      HEAPF32[($7 + 160 | 0) >> 2] = Math_fround($1 + Math_fround(1.0));
      HEAP32[($7 + 104 | 0) >> 2] = 1077936128;
      HEAP32[($7 + 80 | 0) >> 2] = 1074161254;
      HEAPF32[($7 + 68 | 0) >> 2] = Math_fround($9 + Math_fround(-3.509999990463257));
      HEAP32[($6 + 1984 | 0) >> 2] = 0;
      HEAP32[($6 + 1988 | 0) >> 2] = 0;
      $4 = Math_fround($18 + ($18 > Math_fround(0.0) ? Math_fround(-3.7699999809265137) : Math_fround(3.7699999809265137)));
      $4 = $4 < Math_fround(7.0) ? $4 : Math_fround(7.0);
      HEAPF32[($7 + 64 | 0) >> 2] = $4 < Math_fround(-7.0) ? Math_fround(-7.0) : $4;
      $13 = Math_fround(2.0999999046325684);
      $4 = Math_fround(3.0);
      break block53;
     }
     $7 = GOT_data_internal___memory_base;
     HEAP32[($7 + 1988 | 0) >> 2] = 0;
     HEAP32[($7 + 1984 | 0) >> 2] = 0;
     if ($4 >= Math_fround(5.0)) {
      break block2
     }
    }
    $7 = GOT_data_internal___memory_base;
    $16 = Math_fround(HEAPF32[(($7 + 1216 | 0) + 16 | 0) >> 2]);
    $7 = HEAP32[($7 + 3024 | 0) >> 2] | 0;
   }
   $6 = GOT_data_internal___memory_base;
   $7 = ($6 + 2e3 | 0) + ((($7 + 119 | 0) & 127 | 0) << 3 | 0) | 0;
   $17 = Math_fround(HEAPF32[($7 + 4 | 0) >> 2]);
   $6 = $6 + 1216 | 0;
   $1 = Math_fround(HEAPF32[($6 + 148 | 0) >> 2]);
   $15 = Math_fround(HEAPF32[$7 >> 2]);
   $2 = Math_fround(HEAPF32[($6 + 144 | 0) >> 2]);
   block57 : {
    block56 : {
     block54 : {
      if (!($16 < Math_fround(.10000000149011612))) {
       break block54
      }
      block55 : {
       if ($9 < Math_fround(6.25)) {
        break block55
       }
       if (!($9 > Math_fround(12.100000381469727))) {
        break block54
       }
      }
      $7 = GOT_data_internal___memory_base + 1216 | 0;
      $16 = Math_fround($0 * Math_fround(5.0));
      $16 = $16 > Math_fround(1.0) ? Math_fround(1.0) : $16;
      HEAPF32[($7 + 148 | 0) >> 2] = Math_fround($1 + Math_fround($16 * Math_fround(Math_fround($9 + Math_fround(.46000000834465027)) - $1)));
      HEAPF32[($7 + 144 | 0) >> 2] = Math_fround($2 + Math_fround($16 * Math_fround(Math_fround($18 + ($4 == Math_fround(1.0) ? Math_fround(-1.25) : $18 < Math_fround(0.0) ? Math_fround(1.25) : Math_fround(-1.25))) - $2)));
      $1 = Math_fround(Math_fround(Math_fround($0 * Math_fround(-6.0)) + Math_fround(1.0)) * Math_fround(HEAPF32[($7 + 152 | 0) >> 2]));
      break block56;
     }
     $16 = Math_fround($15 - $2);
     $17 = Math_fround($17 - $1);
     if (!(Math_fround(Math_sqrt(Math_fround(Math_fround($16 * $16) + Math_fround($17 * $17)))) > Math_fround(.03999999910593033))) {
      break block57
     }
     $15 = Math_fround($18 - $2);
     $1148 = Math_fround($15 * $15);
     $15 = Math_fround($9 - $1);
     if (!(Math_fround(Math_sqrt(Math_fround($1148 + Math_fround($15 * $15)))) > Math_fround(.8899999856948853))) {
      break block57
     }
     $7 = GOT_data_internal___memory_base + 1216 | 0;
     $15 = Math_fround($0 * Math_fround(13.0));
     $15 = $15 > Math_fround(1.0) ? Math_fround(1.0) : $15;
     HEAPF32[($7 + 148 | 0) >> 2] = Math_fround($1 + Math_fround($15 * $17));
     HEAPF32[($7 + 144 | 0) >> 2] = Math_fround($2 + Math_fround($15 * $16));
     $7 = $16 < Math_fround(0.0);
     $1 = $7 ? Math_fround(-$16) : $16;
     $6 = $17 < Math_fround(0.0);
     $2 = $6 ? Math_fround(-$17) : $17;
     $1198 = $1 < $2 ? $1 : $2;
     $3 = $1 > $2;
     $1 = $3 ? $1 : $2;
     $1 = Math_fround($1198 / ($1 < Math_fround(9.999999747378752e-05) ? Math_fround(9.999999747378752e-05) : $1));
     $1 = Math_fround($1 * Math_fround(Math_fround(Math_fround($1 * Math_fround($1 * Math_fround(-.2879999876022339))) + Math_fround(.9950000047683716)) + Math_fround($1 * Math_fround($1 * Math_fround($1 * Math_fround($1 * Math_fround(.07800000160932541)))))));
     $1 = $3 ? Math_fround(Math_fround(1.570796251296997) - $1) : $1;
     $1 = $6 ? Math_fround(Math_fround(3.1415929794311523) - $1) : $1;
     $1 = Math_fround(($7 ? Math_fround(-$1) : $1) * Math_fround(.7799999713897705));
    }
    HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 152 | 0) >> 2] = $1;
   }
   block58 : {
    if (Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 76 | 0) >> 2]) == Math_fround(0.0)) {
     break block58
    }
    $7 = GOT_data_internal___memory_base + 1216 | 0;
    $2 = Math_fround(Math_fround(HEAPF32[($7 + 72 | 0) >> 2]) - $0);
    HEAPF32[($7 + 72 | 0) >> 2] = $2;
    $1 = Math_fround(Math_fround($0 * Math_fround(.8230000138282776)) + Math_fround(HEAPF32[($7 + 140 | 0) >> 2]));
    $1 = $1 > Math_fround(1.0) ? Math_fround(1.0) : $1;
    HEAPF32[($7 + 140 | 0) >> 2] = $1;
    block59 : {
     if (!($1 >= Math_fround(1.0))) {
      break block59
     }
     $7 = GOT_data_internal___memory_base + 1216 | 0;
     $1 = Math_fround(HEAPF32[($7 + 68 | 0) >> 2]);
     $1277 = $1;
     $17 = ($5 | 0) == (4 | 0) ? Math_fround(4.380000114440918) : ($5 | 0) == (3 | 0) ? Math_fround(3.680000066757202) : Math_fround(3.6500000953674316);
     $1 = Math_fround($9 - $1);
     $1289 = $1;
     $15 = Math_fround(HEAPF32[($7 + 64 | 0) >> 2]);
     $16 = Math_fround($18 - $15);
     $1 = Math_fround(Math_sqrt(Math_fround(Math_fround($16 * $16) + Math_fround($1 * $1))));
     $1 = $1 < Math_fround(.009999999776482582) ? Math_fround(.009999999776482582) : $1;
     $12 = Math_fround($1289 / $1);
     $19 = Math_fround($1277 + Math_fround($17 * Math_fround($0 * $12)));
     HEAPF32[($7 + 68 | 0) >> 2] = $19;
     $16 = Math_fround($16 / $1);
     $0 = Math_fround($15 + Math_fround($17 * Math_fround($0 * $16)));
     HEAPF32[($7 + 64 | 0) >> 2] = $0;
     if (!($1 < Math_fround(1.5950000286102295))) {
      break block59
     }
     if ($13 > Math_fround(0.0)) {
      break block59
     }
     if ($10 > Math_fround(.0949999988079071)) {
      break block59
     }
     if ($11 > Math_fround(0.0)) {
      break block59
     }
     $7 = GOT_data_internal___memory_base + 1216 | 0;
     HEAP32[($7 + 80 | 0) >> 2] = 1072399647;
     HEAPF32[($7 + 68 | 0) >> 2] = Math_fround($19 - Math_fround($12 * Math_fround(2.309999942779541)));
     HEAPF32[($7 + 64 | 0) >> 2] = Math_fround($0 - Math_fround($16 * Math_fround(2.309999942779541)));
     $1 = Math_fround(Math_fround(HEAPF32[($7 + 36 | 0) >> 2]) + Math_fround(-1.0));
     HEAPF32[($7 + 36 | 0) >> 2] = $1;
     $0 = Math_fround(4.0);
     block60 : {
      if (!($1 <= Math_fround(0.0))) {
       break block60
      }
      HEAP32[((GOT_data_internal___memory_base + 1216 | 0) + 20 | 0) >> 2] = 1086324736;
      $0 = Math_fround(7.0);
      $4 = Math_fround(6.0);
     }
     $7 = GOT_data_internal___memory_base + 1216 | 0;
     HEAPF32[($7 + 104 | 0) >> 2] = $0;
     HEAPF32[($7 + 160 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($7 + 160 | 0) >> 2]) + Math_fround(1.0));
     $13 = Math_fround(1.840000033378601);
    }
    if (($5 | 0) != (3 | 0)) {
     break block58
    }
    if (!($2 <= Math_fround(0.0))) {
     break block58
    }
    $7 = GOT_data_internal___memory_base + 1216 | 0;
    HEAP32[($7 + 104 | 0) >> 2] = 1093664768;
    HEAP32[($7 + 24 | 0) >> 2] = 1106771968;
    HEAP32[($7 + 76 | 0) >> 2] = 0;
    HEAPF32[($7 + 160 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($7 + 160 | 0) >> 2]) + Math_fround(1.0));
   }
   if ($4 == Math_fround(6.0)) {
    break block2
   }
   $6 = GOT_data_internal___memory_base;
   $7 = $6 + 1920 | 0;
   $3 = $6 + 1184 | 0;
   $6 = $6 + 1216 | 0;
   $16 = Math_fround(HEAPF32[($6 + 160 | 0) >> 2]);
   $2 = Math_fround(HEAPF32[($6 + 36 | 0) >> 2]);
   $6 = 0;
   label1 : while (1) {
    HEAP32[($7 + 8 | 0) >> 2] = 1065353216;
    $1 = Math_fround(HEAPF32[$3 >> 2]);
    HEAPF32[($7 + 4 | 0) >> 2] = $1;
    block62 : {
     block61 : {
      $0 = Math_fround($6 >>> 0);
      $0 = Math_fround(Math_fround(Math_fround($0 * Math_fround(2.5)) + $8) / Math_fround(Math_fround($0 * Math_fround(-.32499998807907104)) + Math_fround(5.800000190734863)));
      if (!(Math_fround(Math_abs($0)) < Math_fround(2147483648.0))) {
       break block61
      }
      $20 = ~~$0;
      break block62;
     }
     $20 = -2147483648;
    }
    $0 = Math_fround(Math_fround(Math_fround(Math_fround($0 - Math_fround($20 | 0)) * Math_fround(24.0)) + Math_fround(-12.0)) * Math_fround(($6 & 1 | 0 ? -1 : 1) | 0));
    HEAPF32[$7 >> 2] = $0;
    block63 : {
     $1 = Math_fround($9 - $1);
     $0 = Math_fround($18 - $0);
     if (!(Math_fround(Math_sqrt(Math_fround(Math_fround($1 * $1) + Math_fround($0 * $0)))) < Math_fround(.925000011920929))) {
      break block63
     }
     if ($13 > Math_fround(0.0)) {
      break block63
     }
     if ($10 > Math_fround(.0949999988079071)) {
      break block63
     }
     if ($11 > Math_fround(0.0)) {
      break block63
     }
     $20 = GOT_data_internal___memory_base + 1216 | 0;
     HEAP32[($20 + 80 | 0) >> 2] = 1072399647;
     $2 = Math_fround($2 + Math_fround(-1.0));
     HEAPF32[($20 + 36 | 0) >> 2] = $2;
     $0 = Math_fround(4.0);
     block64 : {
      if (!($2 <= Math_fround(0.0))) {
       break block64
      }
      HEAP32[((GOT_data_internal___memory_base + 1216 | 0) + 20 | 0) >> 2] = 1086324736;
      $0 = Math_fround(7.0);
      $4 = Math_fround(6.0);
     }
     $20 = GOT_data_internal___memory_base + 1216 | 0;
     $16 = Math_fround($16 + Math_fround(1.0));
     HEAPF32[($20 + 160 | 0) >> 2] = $16;
     HEAPF32[($20 + 104 | 0) >> 2] = $0;
     $13 = Math_fround(1.840000033378601);
    }
    $3 = $3 + 4 | 0;
    $7 = $7 + 12 | 0;
    $6 = $6 + 1 | 0;
    if (($6 | 0) != (5 | 0)) {
     continue label1
    }
    break label1;
   };
   if ($4 == Math_fround(6.0)) {
    break block2
   }
   block66 : {
    block65 : {
     if (($5 | 0) != (2 | 0)) {
      break block65
     }
     if (!($9 > Math_fround(14.4399995803833))) {
      break block65
     }
     $0 = Math_fround($18 + Math_fround(-4.289999961853027));
     $1490 = Math_fround($0 * $0);
     $0 = Math_fround($9 + Math_fround(-15.5));
     if (!(Math_fround(Math_sqrt(Math_fround($1490 + Math_fround($0 * $0)))) < Math_fround(2.0899999141693115))) {
      break block66
     }
     $7 = GOT_data_internal___memory_base + 1216 | 0;
     HEAP32[($7 + 76 | 0) >> 2] = 0;
     i64toi32_i32$0 = 0;
     HEAP32[($7 + 20 | 0) >> 2] = 1077936128;
     HEAP32[($7 + 24 | 0) >> 2] = i64toi32_i32$0;
     HEAP32[($7 + 112 | 0) >> 2] = 0;
     HEAP32[($7 + 36 | 0) >> 2] = 1077936128;
     HEAPF32[($7 + 160 | 0) >> 2] = Math_fround($16 + Math_fround(1.0));
     HEAP32[($7 + 104 | 0) >> 2] = 1084227584;
     $0 = Math_fround(HEAPF32[($7 + 28 | 0) >> 2]);
     HEAP32[($7 + 28 | 0) >> 2] = 0;
     HEAPF32[($7 + 32 | 0) >> 2] = Math_fround($0 + Math_fround(HEAPF32[($7 + 32 | 0) >> 2]));
     break block66;
    }
    if (($5 | 0) != (4 | 0)) {
     break block66
    }
    if (!($9 > Math_fround(78.41000366210938))) {
     break block66
    }
    if (!(($18 < Math_fround(0.0) ? Math_fround(-$18) : $18) < Math_fround(4.409999847412109))) {
     break block66
    }
    $7 = GOT_data_internal___memory_base;
    finish__();
    $9 = Math_fround(HEAPF32[(($7 + 1216 | 0) + 4 | 0) >> 2]);
   }
   block68 : {
    block67 : {
     if (!($9 < Math_fround(12.0))) {
      break block67
     }
     $0 = Math_fround(0.0);
     break block68;
    }
    block69 : {
     if (!($9 < Math_fround(37.0))) {
      break block69
     }
     $0 = Math_fround(1.0);
     break block68;
    }
    block70 : {
     if (!($9 < Math_fround(53.0))) {
      break block70
     }
     $0 = Math_fround(2.0);
     break block68;
    }
    $0 = $9 < Math_fround(72.0) ? Math_fround(3.0) : Math_fround(4.0);
   }
   $7 = GOT_data_internal___memory_base + 1216 | 0;
   HEAP32[($7 + 56 | 0) >> 2] = -1082130432;
   HEAPF32[($7 + 136 | 0) >> 2] = $0;
   if (($14 | 0) < (1 | 0)) {
    break block2
   }
   $7 = GOT_data_internal___memory_base;
   $6 = $7 + 1408 | 0;
   $7 = $7 + 1216 | 0;
   $18 = Math_fround(HEAPF32[$7 >> 2]);
   $0 = Math_fround(HEAPF32[($7 + 20 | 0) >> 2]);
   $1 = Math_fround(2.369999885559082);
   $7 = 0;
   label2 : while (1) {
    block71 : {
     if (Math_fround(HEAPF32[($6 + 12 | 0) >> 2]) != Math_fround(0.0)) {
      break block71
     }
     if ($0 == Math_fround(0.0) & ($7 | 0) != (0 | 0) | 0) {
      break block71
     }
     if ($0 == Math_fround(1.0) & ($7 | 0) != (1 | 0) | 0) {
      break block71
     }
     if ($0 != Math_fround(3.0) & $7 >>> 0 > 1 >>> 0 | 0) {
      break block71
     }
     $4 = Math_fround($9 - Math_fround(HEAPF32[($6 + 4 | 0) >> 2]));
     $1589 = Math_fround($4 * $4);
     $4 = Math_fround($18 - Math_fround(HEAPF32[$6 >> 2]));
     $4 = Math_fround(Math_sqrt(Math_fround($1589 + Math_fround($4 * $4))));
     if (!($4 < $1)) {
      break block71
     }
     HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 56 | 0) >> 2] = Math_fround($7 >>> 0);
     $1 = $4;
    }
    $6 = $6 + 20 | 0;
    $7 = $7 + 1 | 0;
    if (($14 | 0) != ($7 | 0)) {
     continue label2
    }
    break label2;
   };
  }
 }
 
 function blocked_float__float_($0, $1) {
  $0 = Math_fround($0);
  $1 = Math_fround($1);
  var $4 = Math_fround(0), $2 = 0, $3 = Math_fround(0);
  $2 = 1;
  block : {
   if ($1 < Math_fround(-2.299999952316284)) {
    break block
   }
   if ($1 > Math_fround(84.55999755859375)) {
    break block
   }
   $3 = $0 < Math_fround(0.0) ? Math_fround(-$0) : $0;
   if ($3 > Math_fround(8.050000190734863)) {
    break block
   }
   $4 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1216 | 0) + 20 | 0) >> 2]);
   block1 : {
    if (!($1 > Math_fround(6.269999980926514))) {
     break block1
    }
    if ($4 < Math_fround(2.0)) {
     break block
    }
   }
   block2 : {
    if (!($1 > Math_fround(17.149999618530273))) {
     break block2
    }
    if ($4 == Math_fround(2.0)) {
     break block
    }
   }
   block3 : {
    if ($4 != Math_fround(3.0)) {
     break block3
    }
    if ($1 < Math_fround(12.359999656677246)) {
     break block
    }
    if ($1 > Math_fround(71.62999725341797)) {
     break block
    }
   }
   block4 : {
    if (!($1 < Math_fround(6.349999904632568))) {
     break block4
    }
    return $0 < Math_fround(-7.349999904632568) | $0 > Math_fround(7.53000020980835) | 0 | 0;
   }
   block5 : {
    if (!($1 < Math_fround(12.0600004196167))) {
     break block5
    }
    $1 = Math_fround($0 + Math_fround(-1.7999999523162842));
    return ($1 < Math_fround(0.0) ? Math_fround(-$1) : $1) > Math_fround(1.0570000410079956) | 0;
   }
   block6 : {
    if (!($1 < Math_fround(18.299999237060547))) {
     break block6
    }
    block7 : {
     if (!($0 < Math_fround(-4.119999885559082))) {
      break block7
     }
     if ($1 > Math_fround(14.199999809265137)) {
      break block
     }
    }
    if (!($0 > Math_fround(6.329999923706055))) {
     break block6
    }
    if ($1 > Math_fround(15.270000457763672)) {
     break block
    }
   }
   block8 : {
    if (!($1 > Math_fround(73.62999725341797))) {
     break block8
    }
    if (!($1 < Math_fround(77.80000305175781))) {
     break block8
    }
    if ($3 > Math_fround(5.630000114440918)) {
     break block
    }
   }
   block9 : {
    if (!($0 > Math_fround(4.940000057220459))) {
     break block9
    }
    if (!($1 > Math_fround(19.56999969482422))) {
     break block9
    }
    if ($1 < Math_fround(21.360000610351562)) {
     break block
    }
   }
   $1 = Math_fround($1 + Math_fround(-76.30000305175781));
   $2 = Math_fround(Math_fround($0 * $0) + Math_fround($1 * $1)) < Math_fround(7.0);
  }
  return $2 | 0;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages < newPages) && (newPages < 65536)) {
   var newBuffer = new ArrayBuffer(newPages << 16);
   var newHEAP8 = new Int8Array(newBuffer);
   newHEAP8.set(HEAP8);
   HEAP8 = new Int8Array(newBuffer);
   HEAP16 = new Int16Array(newBuffer);
   HEAP32 = new Int32Array(newBuffer);
   HEAPU8 = new Uint8Array(newBuffer);
   HEAPU16 = new Uint16Array(newBuffer);
   HEAPU32 = new Uint32Array(newBuffer);
   HEAPF32 = new Float32Array(newBuffer);
   HEAPF64 = new Float64Array(newBuffer);
   buffer = newBuffer;
   bufferView = HEAPU8;
  }
  return oldPages;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "data": data, 
  "caches": caches, 
  "hazards": hazards, 
  "size": size, 
  "start": start, 
  "choose": choose, 
  "step": step
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var data = retasmFunc.data;
export var caches = retasmFunc.caches;
export var hazards = retasmFunc.hazards;
export var size = retasmFunc.size;
export var start = retasmFunc.start;
export var choose = retasmFunc.choose;
export var step = retasmFunc.step;
