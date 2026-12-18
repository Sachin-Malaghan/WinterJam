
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
  base64DecodeToExistingUint8Array(bufferView, 1024, "AQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAABAAAAAIAAAAFAAAAAAAAAFoAAAD6AAAARgAAAKAAAAB4AAAALAEAAGQAAADCAQAAjAAAAA==");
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
 var __stack_pointer = 72608;
 var GOT_data_internal___memory_base = 0;
 function data() {
  return GOT_data_internal___memory_base + 1120 | 0 | 0;
 }
 
 function size() {
  return HEAP32[(GOT_data_internal___memory_base + 1268 | 0) >> 2] | 0 | 0;
 }
 
 function caches() {
  return GOT_data_internal___memory_base + 1280 | 0 | 0;
 }
 
 function buildings() {
  return GOT_data_internal___memory_base + 3584 | 0 | 0;
 }
 
 function buildingCount() {
  return HEAP32[(GOT_data_internal___memory_base + 7040 | 0) >> 2] | 0 | 0;
 }
 
 function span() {
  return Math_fround(Math_fround(120.0));
 }
 
 function radius() {
  return Math_fround(Math_fround(4.150000095367432));
 }
 
 function start($0, $1, $2, $3) {
  $0 = $0 | 0;
  $1 = $1 | 0;
  $2 = $2 | 0;
  $3 = $3 | 0;
  var i64toi32_i32$1 = 0, i64toi32_i32$0 = 0, $17 = 0, $4 = 0, $5 = 0, $8 = 0, $11 = Math_fround(0), $15 = Math_fround(0), $6 = 0, $7 = 0, $9 = Math_fround(0), $16 = 0, $14 = 0, $10 = Math_fround(0), $12 = Math_fround(0), $13 = 0;
  $4 = GOT_data_internal___memory_base + 1120 | 0;
  HEAP32[($4 + 144 | 0) >> 2] = 0;
  i64toi32_i32$1 = $4;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 136 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 140 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 128 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 132 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 120 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 124 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 112 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 116 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 104 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 108 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 96 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 100 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 0;
  HEAP32[(i64toi32_i32$1 + 88 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 92 | 0) >> 2] = i64toi32_i32$0;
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
  HEAP32[(i64toi32_i32$1 + 56 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 60 | 0) >> 2] = i64toi32_i32$0;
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
  $5 = 89314;
  $6 = -6;
  $7 = 0;
  label1 : while (1) {
   $8 = Math_imul($6, 10) + 5 | 0;
   $9 = Math_fround($8 | 0);
   $10 = ($6 | 0) < (0 | 0) ? Math_fround(-$9) : $9;
   $11 = Math_fround($9 + Math_fround(25.0));
   $12 = Math_fround($11 * $11);
   $4 = -55;
   $13 = ($6 | 0) > (-1 | 0);
   $14 = ($8 | 0) == (-5 | 0);
   $8 = -6;
   label : while (1) {
    block1 : {
     block : {
      $11 = Math_fround($4 | 0);
      if (!((($8 | 0) < (0 | 0) ? Math_fround(-$11) : $11) < Math_fround(6.0))) {
       break block
      }
      if ($10 < Math_fround(6.0)) {
       break block1
      }
     }
     $15 = Math_fround($11 + Math_fround(-25.0));
     if (Math_fround(Math_sqrt(Math_fround($12 + Math_fround($15 * $15)))) < Math_fround(10.100000381469727)) {
      break block1
     }
     block3 : {
      block2 : {
       $16 = Math_imul($5, 1664525) + 1013904223 | 0;
       $15 = Math_fround(Math_fround(Math_fround(($16 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround(10.0));
       if (!(Math_fround(Math_abs($15)) < Math_fround(2147483648.0))) {
        break block2
       }
       $17 = ~~$15;
       break block3;
      }
      $17 = -2147483648;
     }
     block5 : {
      block4 : {
       $17 = ($8 | 0) < (-2 | 0) ? (($17 | 0) < (5 | 0) ? ($13 ? 7 : $17) : $17) : $17;
       $17 = ($6 | 0) > (0 | 0) ? (($8 | 0) > (1 | 0) ? (($17 | 0) > (5 | 0) ? $17 : 5) : $17) : $17;
       $17 = ($17 | 0) == (9 | 0) ? 0 : $17;
       $5 = ($4 | 0) == (15 | 0);
       $17 = $14 ? ($5 ? 8 : $17) : $17;
       $17 = $14 ? (($4 | 0) == (-15 | 0) ? 1 : $17) : $17;
       $5 = $6 ? $17 : $5 ? 5 : $17;
       if (($5 | 0) >= (5 | 0)) {
        break block4
       }
       $15 = Math_fround(1.9900000095367432);
       break block5;
      }
      $15 = Math_fround(1.5499999523162842);
      block6 : {
       switch ($5 + -5 | 0 | 0) {
       default:
        $15 = ($5 | 0) == (7 | 0) ? Math_fround(1.2000000476837158) : Math_fround(1.649999976158142);
        break block5;
       case 0:
        break block5;
       case 1:
        break block6;
       };
      }
      $15 = Math_fround(.9300000071525574);
     }
     $17 = (GOT_data_internal___memory_base + 3584 | 0) + Math_imul($7, 24) | 0;
     HEAPF32[($17 + 8 | 0) >> 2] = Math_fround($5 | 0);
     HEAPF32[($17 + 4 | 0) >> 2] = $9;
     HEAPF32[$17 >> 2] = $11;
     $5 = Math_imul($16, 389569705) + 1196435762 | 0;
     $11 = Math_fround(Math_fround(Math_fround(Math_fround(($5 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround(.25999999046325684)) + Math_fround(.9200000166893005));
     HEAPF32[($17 + 20 | 0) >> 2] = $11;
     HEAPF32[($17 + 16 | 0) >> 2] = Math_fround(Math_fround(Math_fround(Math_fround(((Math_imul($16, 1664525) + 1013904223 | 0) >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) + Math_fround(-.5)) * Math_fround(1.399999976158142));
     HEAPF32[($17 + 12 | 0) >> 2] = Math_fround($11 * $15);
     $7 = $7 + 1 | 0;
    }
    $4 = $4 + 10 | 0;
    $8 = $8 + 1 | 0;
    if (($8 | 0) != (6 | 0)) {
     continue label
    }
    break label;
   };
   $6 = $6 + 1 | 0;
   if (($6 | 0) != (6 | 0)) {
    continue label1
   }
   break label1;
  };
  $4 = GOT_data_internal___memory_base;
  HEAP32[($4 + 7040 | 0) >> 2] = $7 + 1 | 0;
  HEAP32[($4 + 7044 | 0) >> 2] = $0;
  $8 = ($4 + 3584 | 0) + Math_imul($7, 24) | 0;
  i64toi32_i32$1 = $8;
  i64toi32_i32$0 = 1065353216;
  HEAP32[(i64toi32_i32$1 + 16 | 0) >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 20 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = 1068540887;
  HEAP32[(i64toi32_i32$1 + 8 | 0) >> 2] = 1091567616;
  HEAP32[(i64toi32_i32$1 + 12 | 0) >> 2] = i64toi32_i32$0;
  i64toi32_i32$0 = -1061473485;
  HEAP32[i64toi32_i32$1 >> 2] = 0;
  HEAP32[(i64toi32_i32$1 + 4 | 0) >> 2] = i64toi32_i32$0;
  scatter__();
  HEAP32[($4 + 7052 | 0) >> 2] = 0;
  HEAP32[($4 + 7048 | 0) >> 2] = 0;
  $4 = $4 + 1120 | 0;
  HEAPF32[($4 + 28 | 0) >> 2] = Math_fround($1 | 0);
  HEAP32[($4 + 132 | 0) >> 2] = 1065353216;
  HEAPF32[($4 + 128 | 0) >> 2] = Math_fround($3 | 0);
  HEAPF32[($4 + 20 | 0) >> 2] = Math_fround($2 | 0);
  i64toi32_i32$1 = $4;
  i64toi32_i32$0 = 1057971241;
  HEAP32[(i64toi32_i32$1 + 96 | 0) >> 2] = -1080117166;
  HEAP32[(i64toi32_i32$1 + 100 | 0) >> 2] = i64toi32_i32$0;
  HEAP32[(i64toi32_i32$1 + 8 | 0) >> 2] = 1047904911;
  HEAP32[(i64toi32_i32$1 + 76 | 0) >> 2] = -1082130432;
  i64toi32_i32$0 = -1082130432;
  HEAP32[(i64toi32_i32$1 + 48 | 0) >> 2] = -1082130432;
  HEAP32[(i64toi32_i32$1 + 52 | 0) >> 2] = i64toi32_i32$0;
 }
 
 function scatter__() {
  var $1 = 0, $4 = 0, $12 = Math_fround(0), $9 = 0, $2 = 0, $10 = 0, $3 = 0, $8 = 0, $11 = Math_fround(0), $0 = 0, $13 = Math_fround(0), $14 = 0, $5 = Math_fround(0), $6 = Math_fround(0), $7 = Math_fround(0), $156 = Math_fround(0);
  $0 = __stack_pointer - 16 | 0;
  $1 = GOT_data_internal___memory_base;
  HEAP32[($1 + 1268 | 0) >> 2] = 0;
  $1 = HEAP32[($1 + 7044 | 0) >> 2] | 0;
  $2 = -6;
  $3 = 0;
  label1 : while (1) {
   $4 = ($2 | 0) > (0 | 0);
   $5 = $4 ? Math_fround(8.399999618530273) : Math_fround(-10.600000381469727);
   $6 = $4 ? Math_fround(1.5) : Math_fround(-2.5999999046325684);
   $7 = Math_fround(Math_imul($2, 10) | 0);
   $4 = -60;
   $8 = -6;
   $9 = $3;
   label : while (1) {
    block : {
     if (!($8 | $2 | 0)) {
      break block
     }
     $10 = Math_imul($1, 389569705) + 1196435762 | 0;
     $11 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(($10 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) + Math_fround(-.5)) * Math_fround(3.450000047683716)) + $7);
     $12 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(((Math_imul($1, 1664525) + 1013904223 | 0) >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) + Math_fround(-.5)) * Math_fround(3.450000047683716)) + Math_fround($4 | 0));
     block1 : {
      if ($4) {
       break block1
      }
      if (!(($11 < Math_fround(0.0) ? Math_fround(-$11) : $11) < Math_fround(12.0))) {
       break block1
      }
      $11 = $5;
      $12 = $6;
     }
     block2 : {
      if ($2) {
       break block2
      }
      if (!(($12 < Math_fround(0.0) ? Math_fround(-$12) : $12) < Math_fround(12.0))) {
       break block2
      }
      $12 = ($8 | 0) > (0 | 0) ? Math_fround(8.600000381469727) : Math_fround(-8.600000381469727);
     }
     $1 = Math_imul($10, 1664525) + 1013904223 | 0;
     HEAP32[(GOT_data_internal___memory_base + 7044 | 0) >> 2] = $1;
     $10 = 10;
     block3 : {
      if (Math_fround(Math_fround(($1 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) < Math_fround(.20800000429153442)) {
       break block3
      }
      $10 = GOT_data_internal___memory_base;
      $1 = Math_imul($1, 1664525) + 1013904223 | 0;
      HEAP32[($10 + 7044 | 0) >> 2] = $1;
      $10 = $10 + 1024 | 0;
      block5 : {
       block4 : {
        $13 = Math_fround(Math_fround(Math_fround(($1 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround(12.0));
        if (!(Math_fround(Math_abs($13)) < Math_fround(2147483648.0))) {
         break block4
        }
        $3 = ~~$13;
        break block5;
       }
       $3 = -2147483648;
      }
      $10 = HEAP32[($10 + ($3 << 2 | 0) | 0) >> 2] | 0;
     }
     $14 = GOT_data_internal___memory_base;
     $3 = $9 + 1 | 0;
     HEAP32[($14 + 1268 | 0) >> 2] = $3;
     $9 = ($14 + 1280 | 0) + ($9 << 4 | 0) | 0;
     HEAP32[($9 + 12 | 0) >> 2] = 0;
     HEAPF32[($9 + 8 | 0) >> 2] = Math_fround($10 | 0);
     HEAPF32[($9 + 4 | 0) >> 2] = $11;
     HEAPF32[$9 >> 2] = $12;
     $9 = $3;
    }
    $8 = $8 + 1 | 0;
    $4 = $4 + 10 | 0;
    if (($4 | 0) != (60 | 0)) {
     continue label
    }
    break label;
   };
   $2 = $2 + 1 | 0;
   if (($2 | 0) != (6 | 0)) {
    continue label1
   }
   break label1;
  };
  block6 : {
   if (($3 | 0) < (1 | 0)) {
    break block6
   }
   $4 = GOT_data_internal___memory_base + 1280 | 0;
   $8 = 0;
   $9 = 0;
   label2 : while (1) {
    block7 : {
     $12 = Math_fround(HEAPF32[$4 >> 2]);
     $156 = Math_fround($12 * $12);
     $12 = Math_fround(HEAPF32[($4 + 4 | 0) >> 2]);
     if (!(Math_fround(Math_sqrt(Math_fround($156 + Math_fround($12 * $12)))) < Math_fround(11.5))) {
      break block7
     }
     HEAP32[($0 + ($9 << 2 | 0) | 0) >> 2] = $8;
     $9 = $9 + 1 | 0;
     $2 = $4 + 8 | 0;
     if (Math_fround(HEAPF32[$2 >> 2]) != Math_fround(10.0)) {
      break block7
     }
     HEAP32[$2 >> 2] = 1090519040;
    }
    $4 = $4 + 16 | 0;
    $8 = $8 + 1 | 0;
    if (($3 | 0) != ($8 | 0)) {
     continue label2
    }
    break label2;
   };
   if (!$9) {
    break block6
   }
   $4 = GOT_data_internal___memory_base;
   $1 = Math_imul($1, 1664525) + 1013904223 | 0;
   HEAP32[($4 + 7044 | 0) >> 2] = $1;
   $4 = $4 + 1280 | 0;
   block9 : {
    block8 : {
     $12 = Math_fround(Math_fround(Math_fround(($1 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround($9 | 0));
     if (!(Math_fround(Math_abs($12)) < Math_fround(2147483648.0))) {
      break block8
     }
     $1 = ~~$12;
     break block9;
    }
    $1 = -2147483648;
   }
   HEAP32[(($4 + ((HEAP32[($0 + ($1 << 2 | 0) | 0) >> 2] | 0) << 4 | 0) | 0) + 8 | 0) >> 2] = 1092616192;
  }
  HEAP32[(GOT_data_internal___memory_base + 7056 | 0) >> 2] = 0;
 }
 
 function step($0, $1, $2, $3) {
  $0 = Math_fround($0);
  $1 = Math_fround($1);
  $2 = Math_fround($2);
  $3 = $3 | 0;
  var $5 = 0, $7 = Math_fround(0), $4 = 0, $15 = Math_fround(0), $13 = 0, $6 = Math_fround(0), $9 = Math_fround(0), $8 = Math_fround(0), $16 = Math_fround(0), $17 = Math_fround(0), $18 = Math_fround(0), $10 = Math_fround(0), $11 = 0, $12 = 0, i64toi32_i32$0 = 0, $14 = 0, $22 = 0, $19 = Math_fround(0), $20 = Math_fround(0), $21 = Math_fround(0), $333 = 0, $336 = Math_fround(0), $347 = Math_fround(0), $364 = Math_fround(0), $564 = Math_fround(0), $614 = Math_fround(0), $785 = Math_fround(0), $1059 = Math_fround(0), $1296 = Math_fround(0), $1464 = Math_fround(0);
  $4 = GOT_data_internal___memory_base;
  $5 = $4 + 1120 | 0;
  $0 = $0 < Math_fround(.03500000014901161) ? $0 : Math_fround(.03500000014901161);
  $6 = $0 < Math_fround(9.999999747378752e-06) ? Math_fround(9.999999747378752e-06) : $0;
  HEAPF32[($5 + 44 | 0) >> 2] = Math_fround($6 + Math_fround(HEAPF32[($5 + 44 | 0) >> 2]));
  $0 = Math_fround(Math_fround(HEAPF32[($5 + 36 | 0) >> 2]) - $6);
  $7 = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
  HEAPF32[($5 + 36 | 0) >> 2] = $7;
  $0 = Math_fround(Math_fround(HEAPF32[($5 + 32 | 0) >> 2]) - $6);
  $8 = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
  HEAPF32[($5 + 32 | 0) >> 2] = $8;
  $0 = Math_fround(Math_fround(HEAPF32[($5 + 88 | 0) >> 2]) - $6);
  $9 = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
  HEAPF32[($5 + 88 | 0) >> 2] = $9;
  $0 = Math_fround(Math_fround(HEAPF32[($5 + 68 | 0) >> 2]) - $6);
  HEAPF32[($5 + 68 | 0) >> 2] = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
  $0 = Math_fround(Math_fround(HEAPF32[($5 + 120 | 0) >> 2]) - $6);
  $10 = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
  HEAPF32[($5 + 120 | 0) >> 2] = $10;
  $0 = Math_fround(Math_fround(HEAPF32[($5 + 124 | 0) >> 2]) - $6);
  HEAPF32[($5 + 124 | 0) >> 2] = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
  $0 = Math_fround(Math_fround(HEAPF32[($5 + 72 | 0) >> 2]) - $6);
  HEAPF32[($5 + 72 | 0) >> 2] = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
  $11 = HEAP32[($4 + 7044 | 0) >> 2] | 0;
  block : {
   $12 = HEAP32[($4 + 1268 | 0) >> 2] | 0;
   if (($12 | 0) < (1 | 0)) {
    break block
   }
   $5 = (GOT_data_internal___memory_base + 1280 | 0) + 8 | 0;
   $4 = $12;
   label : while (1) {
    block1 : {
     $13 = $5 + 4 | 0;
     $0 = Math_fround(HEAPF32[$13 >> 2]);
     if ($0 <= Math_fround(0.0)) {
      break block1
     }
     $0 = Math_fround($0 - $6);
     HEAPF32[$13 >> 2] = $0;
     if (!($0 <= Math_fround(0.0))) {
      break block1
     }
     HEAP32[$13 >> 2] = 0;
     $11 = Math_imul($11, 1664525) + 1013904223 | 0;
     HEAP32[(GOT_data_internal___memory_base + 7044 | 0) >> 2] = $11;
     $13 = 10;
     block2 : {
      if (Math_fround(Math_fround(($11 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) < Math_fround(.20800000429153442)) {
       break block2
      }
      $13 = GOT_data_internal___memory_base;
      $11 = Math_imul($11, 1664525) + 1013904223 | 0;
      HEAP32[($13 + 7044 | 0) >> 2] = $11;
      $13 = $13 + 1024 | 0;
      block4 : {
       block3 : {
        $0 = Math_fround(Math_fround(Math_fround(($11 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround(12.0));
        if (!(Math_fround(Math_abs($0)) < Math_fround(2147483648.0))) {
         break block3
        }
        $14 = ~~$0;
        break block4;
       }
       $14 = -2147483648;
      }
      $13 = HEAP32[($13 + ($14 << 2 | 0) | 0) >> 2] | 0;
     }
     HEAPF32[$5 >> 2] = Math_fround($13 | 0);
    }
    $5 = $5 + 16 | 0;
    $4 = $4 + -1 | 0;
    if ($4) {
     continue label
    }
    break label;
   };
  }
  block5 : {
   $0 = Math_fround(Math_sqrt(Math_fround(Math_fround($1 * $1) + Math_fround($2 * $2))));
   if (!($0 > Math_fround(1.0))) {
    break block5
   }
   $2 = Math_fround($2 / $0);
   $1 = Math_fround($1 / $0);
  }
  $15 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 40 | 0) >> 2]);
  block6 : {
   if (!($3 & 2 | 0)) {
    break block6
   }
   if ($9 != Math_fround(0.0)) {
    break block6
   }
   if ($15 != Math_fround(0.0)) {
    break block6
   }
   $5 = GOT_data_internal___memory_base + 1120 | 0;
   HEAP32[($5 + 32 | 0) >> 2] = 1048810881;
   i64toi32_i32$0 = 1072231875;
   HEAP32[($5 + 84 | 0) >> 2] = 1091567616;
   HEAP32[($5 + 88 | 0) >> 2] = i64toi32_i32$0;
   HEAPF32[($5 + 108 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 108 | 0) >> 2]) + Math_fround(1.0));
   $8 = Math_fround(.25699999928474426);
  }
  block18 : {
   block14 : {
    block13 : {
     block9 : {
      block8 : {
       block7 : {
        if (!($3 & 4 | 0)) {
         break block7
        }
        if ($7 != Math_fround(0.0)) {
         break block7
        }
        if ($15 != Math_fround(0.0)) {
         break block7
        }
        $5 = GOT_data_internal___memory_base + 1120 | 0;
        HEAP32[($5 + 84 | 0) >> 2] = 1090519040;
        HEAP32[($5 + 36 | 0) >> 2] = 1060135502;
        $0 = Math_fround(HEAPF32[($5 + 108 | 0) >> 2]);
        break block8;
       }
       if (!($3 & 1 | 0)) {
        break block9
       }
       if ($15 != Math_fround(0.0)) {
        break block9
       }
       if ($7 != Math_fround(0.0)) {
        break block9
       }
       HEAP32[((GOT_data_internal___memory_base + 1120 | 0) + 48 | 0) >> 2] = -1082130432;
       $4 = 0;
       block11 : {
        block10 : {
         if (($12 | 0) > (0 | 0)) {
          break block10
         }
         $0 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 108 | 0) >> 2]);
         break block11;
        }
        $13 = GOT_data_internal___memory_base;
        $5 = $13 + 1280 | 0;
        $13 = $13 + 1120 | 0;
        $16 = Math_fround(HEAPF32[($13 + 4 | 0) >> 2]);
        $17 = Math_fround(HEAPF32[$13 >> 2]);
        $9 = Math_fround(2.490000009536743);
        $18 = Math_fround(-1.0);
        label1 : while (1) {
         block12 : {
          if (Math_fround(HEAPF32[($5 + 12 | 0) >> 2]) > Math_fround(0.0)) {
           break block12
          }
          $0 = Math_fround(Math_fround(HEAPF32[$5 >> 2]) - $17);
          $0 = Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
          if (($0 < Math_fround(0.0) ? Math_fround(-$0) : $0) > $9) {
           break block12
          }
          $7 = Math_fround(Math_fround(HEAPF32[($5 + 4 | 0) >> 2]) - $16);
          $7 = Math_fround($7 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($7 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
          if (($7 < Math_fround(0.0) ? Math_fround(-$7) : $7) > $9) {
           break block12
          }
          $0 = Math_fround(Math_sqrt(Math_fround(Math_fround($0 * $0) + Math_fround($7 * $7))));
          if (!($0 < $9)) {
           break block12
          }
          $18 = Math_fround($4 >>> 0);
          HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 48 | 0) >> 2] = $18;
          $9 = $0;
         }
         $5 = $5 + 16 | 0;
         $4 = $4 + 1 | 0;
         if (($12 | 0) != ($4 | 0)) {
          continue label1
         }
         break label1;
        };
        $0 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 108 | 0) >> 2]);
        if (!($18 < Math_fround(0.0))) {
         break block13
        }
       }
       HEAP32[((GOT_data_internal___memory_base + 1120 | 0) + 84 | 0) >> 2] = 1094713344;
      }
      HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 108 | 0) >> 2] = Math_fround($0 + Math_fround(1.0));
     }
     if ($15 != Math_fround(0.0)) {
      break block14
     }
     $5 = GOT_data_internal___memory_base;
     $4 = $5 + 7052 | 0;
     $333 = $4;
     $0 = Math_fround(HEAPF32[$4 >> 2]);
     $336 = $0;
     $7 = $8 > Math_fround(0.0) ? Math_fround(15.600000381469727) : $10 > Math_fround(0.0) ? Math_fround(8.600000381469727) : Math_fround(6.679999828338623);
     $347 = Math_fround(Math_fround($1 * $7) - $0);
     $4 = $5 + 1120 | 0;
     $19 = Math_fround(HEAPF32[$4 >> 2]);
     $0 = Math_fround($19 + Math_fround(-25.0));
     $0 = Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
     $364 = Math_fround($0 * $0);
     $20 = Math_fround(HEAPF32[($4 + 4 | 0) >> 2]);
     $0 = Math_fround($20 + Math_fround(25.0));
     $0 = Math_fround(Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0))) * Math_fround(1.1200000047683716));
     $0 = Math_fround($6 * (Math_fround($364 + Math_fround($0 * $0)) < Math_fround(90.0) ? Math_fround(5.619999885559082) : Math_fround(20.0)));
     $0 = $0 > Math_fround(1.0) ? Math_fround(1.0) : $0;
     $16 = Math_fround($336 + Math_fround($347 * $0));
     HEAPF32[$333 >> 2] = $16;
     $4 = $5 + 7048 | 0;
     $9 = Math_fround(HEAPF32[$4 >> 2]);
     $10 = Math_fround($9 + Math_fround(Math_fround(Math_fround($2 * $7) - $9) * $0));
     HEAPF32[$4 >> 2] = $10;
     $17 = Math_fround($20 + Math_fround($6 * $10));
     $9 = Math_fround($19 + Math_fround($6 * $16));
     block15 : {
      $4 = HEAP32[($5 + 7040 | 0) >> 2] | 0;
      if (($4 | 0) < (1 | 0)) {
       break block15
      }
      $5 = GOT_data_internal___memory_base + 3584 | 0;
      $21 = Math_fround(Math_fround(Math_sqrt(Math_fround(Math_fround($16 * $16) + Math_fround($10 * $10)))) * Math_fround(.6000000238418579));
      label2 : while (1) {
       block16 : {
        $0 = Math_fround($9 - Math_fround(HEAPF32[$5 >> 2]));
        $0 = Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
        $15 = Math_fround(HEAPF32[($5 + 12 | 0) >> 2]);
        if (($0 < Math_fround(0.0) ? Math_fround(-$0) : $0) > $15) {
         break block16
        }
        $7 = Math_fround($17 - Math_fround(HEAPF32[($5 + 4 | 0) >> 2]));
        $7 = Math_fround($7 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($7 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
        if (($7 < Math_fround(0.0) ? Math_fround(-$7) : $7) > $15) {
         break block16
        }
        $8 = Math_fround(Math_sqrt(Math_fround(Math_fround($0 * $0) + Math_fround($7 * $7))));
        if (!($8 < $15)) {
         break block16
        }
        if (!($8 > Math_fround(1.0000000474974513e-03))) {
         break block16
        }
        block17 : {
         $18 = Math_fround(Math_fround(Math_fround($10 * $0) - Math_fround($16 * $7)) / $8);
         $13 = $18 < Math_fround(0.0);
         $18 = $13 ? Math_fround(-$18) : $18;
         if (!($18 < $21)) {
          break block17
         }
         $18 = Math_fround($21 - $18);
         $18 = Math_fround(Math_fround($6 * ($13 ? Math_fround(-$18) : $18)) / $8);
         $17 = Math_fround($17 + Math_fround($0 * $18));
         $9 = Math_fround($9 - Math_fround($7 * $18));
        }
        $15 = Math_fround(Math_fround($15 - $8) / $8);
        $17 = Math_fround(Math_fround($7 * $15) + $17);
        $9 = Math_fround(Math_fround($0 * $15) + $9);
       }
       $5 = $5 + 24 | 0;
       $4 = $4 + -1 | 0;
       if ($4) {
        continue label2
       }
       break label2;
      };
     }
     $5 = GOT_data_internal___memory_base + 1120 | 0;
     HEAPF32[($5 + 4 | 0) >> 2] = $17;
     HEAPF32[$5 >> 2] = $9;
     $0 = Math_fround($17 - $20);
     $564 = Math_fround($0 * $0);
     $0 = Math_fround($9 - $19);
     $0 = Math_fround(Math_sqrt(Math_fround($564 + Math_fround($0 * $0))));
     $7 = Math_fround($0 / $6);
     HEAPF32[($5 + 16 | 0) >> 2] = $7;
     HEAPF32[($5 + 12 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 12 | 0) >> 2]) + $0);
     $0 = Math_fround(HEAPF32[($5 + 8 | 0) >> 2]);
     $5 = $2 < Math_fround(0.0);
     $15 = $5 ? Math_fround(-$2) : $2;
     $4 = $1 < Math_fround(0.0);
     $8 = $4 ? Math_fround(-$1) : $1;
     if (!(Math_fround($15 + $8) > Math_fround(.07500000298023224))) {
      break block18
     }
     $2 = Math_fround($6 * Math_fround(-13.0));
     $614 = $8 < $15 ? $8 : $15;
     $13 = $8 > $15;
     $15 = $13 ? $8 : $15;
     $15 = Math_fround($614 / ($15 < Math_fround(9.999999747378752e-05) ? Math_fround(9.999999747378752e-05) : $15));
     $15 = Math_fround($15 * Math_fround(Math_fround(Math_fround($15 * Math_fround($15 * Math_fround(-.2879999876022339))) + Math_fround(.9950000047683716)) + Math_fround($15 * Math_fround($15 * Math_fround($15 * Math_fround($15 * Math_fround(.07800000160932541)))))));
     $15 = $13 ? Math_fround(Math_fround(1.570796251296997) - $15) : $15;
     $15 = $5 ? Math_fround(Math_fround(3.1415929794311523) - $15) : $15;
     $15 = Math_fround(($4 ? Math_fround(-$15) : $15) - $0);
     $15 = $15 > Math_fround(3.141590118408203) ? Math_fround($15 + Math_fround(-6.283185005187988)) : $15;
     $15 = $15 < Math_fround(-3.141590118408203) ? Math_fround($15 + Math_fround(6.283185005187988)) : $15;
     $8 = Math_fround($6 * Math_fround(13.0));
     $15 = $15 < $8 ? $15 : $8;
     $0 = Math_fround($0 + ($15 < $2 ? $2 : $15));
     $0 = $0 > Math_fround(3.1415929794311523) ? Math_fround($0 + Math_fround(-6.283185005187988)) : $0;
     $0 = $0 < Math_fround(-3.1415929794311523) ? Math_fround($0 + Math_fround(6.283185005187988)) : $0;
     HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 8 | 0) >> 2] = $0;
     break block18;
    }
    $5 = GOT_data_internal___memory_base + 1120 | 0;
    HEAPF32[($5 + 108 | 0) >> 2] = Math_fround($0 + Math_fround(1.0));
    HEAP32[($5 + 84 | 0) >> 2] = 1065353216;
    HEAPF32[($5 + 52 | 0) >> 2] = $18;
    $15 = Math_fround(.6399999856948853);
   }
   $4 = GOT_data_internal___memory_base;
   $5 = $4 + 1120 | 0;
   $0 = Math_fround($15 - $6);
   $2 = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
   HEAPF32[($5 + 40 | 0) >> 2] = $2;
   $4 = $4 + 1280 | 0;
   block20 : {
    block19 : {
     $0 = Math_fround(HEAPF32[($5 + 52 | 0) >> 2]);
     if (!(Math_fround(Math_abs($0)) < Math_fround(2147483648.0))) {
      break block19
     }
     $13 = ~~$0;
     break block20;
    }
    $13 = -2147483648;
   }
   $1 = Math_fround(HEAPF32[($5 + 8 | 0) >> 2]);
   $16 = Math_fround($6 * Math_fround(-13.0));
   $4 = $4 + ($13 << 4 | 0) | 0;
   $9 = Math_fround(HEAPF32[$5 >> 2]);
   $0 = Math_fround(Math_fround(HEAPF32[$4 >> 2]) - $9);
   $15 = Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
   $14 = $15 < Math_fround(0.0);
   $0 = $14 ? Math_fround(-$15) : $15;
   $17 = Math_fround(HEAPF32[($5 + 4 | 0) >> 2]);
   $7 = Math_fround(Math_fround(HEAPF32[($4 + 4 | 0) >> 2]) - $17);
   $8 = Math_fround($7 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($7 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
   $3 = $8 < Math_fround(0.0);
   $7 = $3 ? Math_fround(-$8) : $8;
   $785 = $0 < $7 ? $0 : $7;
   $22 = $0 > $7;
   $0 = $22 ? $0 : $7;
   $0 = Math_fround($785 / ($0 < Math_fround(9.999999747378752e-05) ? Math_fround(9.999999747378752e-05) : $0));
   $0 = Math_fround($0 * Math_fround(Math_fround(Math_fround($0 * Math_fround($0 * Math_fround(-.2879999876022339))) + Math_fround(.9950000047683716)) + Math_fround($0 * Math_fround($0 * Math_fround($0 * Math_fround($0 * Math_fround(.07800000160932541)))))));
   $0 = $22 ? Math_fround(Math_fround(1.570796251296997) - $0) : $0;
   $0 = $3 ? Math_fround(Math_fround(3.1415929794311523) - $0) : $0;
   $0 = Math_fround(($14 ? Math_fround(-$0) : $0) - $1);
   $0 = $0 > Math_fround(3.141590118408203) ? Math_fround($0 + Math_fround(-6.283185005187988)) : $0;
   $0 = $0 < Math_fround(-3.141590118408203) ? Math_fround($0 + Math_fround(6.283185005187988)) : $0;
   $7 = Math_fround($6 * Math_fround(13.0));
   $0 = $0 < $7 ? $0 : $7;
   $0 = Math_fround($1 + ($0 < $16 ? $16 : $0));
   $0 = $0 > Math_fround(3.1415929794311523) ? Math_fround($0 + Math_fround(-6.283185005187988)) : $0;
   $0 = $0 < Math_fround(-3.1415929794311523) ? Math_fround($0 + Math_fround(6.283185005187988)) : $0;
   HEAPF32[($5 + 8 | 0) >> 2] = $0;
   block21 : {
    if (!($2 <= Math_fround(.3190000057220459))) {
     break block21
    }
    if (Math_fround(HEAPF32[($4 + 12 | 0) >> 2]) != Math_fround(0.0)) {
     break block21
    }
    $5 = GOT_data_internal___memory_base;
    $7 = Math_fround(HEAPF32[($4 + 8 | 0) >> 2]);
    block24 : {
     block22 : {
      $2 = Math_fround(HEAPF32[(($5 + 1120 | 0) + 64 | 0) >> 2]);
      if ($2 != Math_fround(0.0)) {
       break block22
      }
      $5 = GOT_data_internal___memory_base;
      block23 : {
       if ($7 == Math_fround(10.0)) {
        break block23
       }
       if ((HEAP32[($5 + 7056 | 0) >> 2] | 0 | 0) < (5 | 0)) {
        break block22
       }
      }
      i64toi32_i32$0 = 1102053376;
      HEAP32[($4 + 8 | 0) >> 2] = 1092616192;
      HEAP32[($4 + 12 | 0) >> 2] = i64toi32_i32$0;
      $5 = GOT_data_internal___memory_base + 1120 | 0;
      HEAPF32[($5 + 76 | 0) >> 2] = Math_fround($13 | 0);
      HEAP32[($5 + 112 | 0) >> 2] = 0;
      HEAP32[($5 + 72 | 0) >> 2] = 0;
      HEAP32[($5 + 92 | 0) >> 2] = 0;
      HEAPF32[($5 + 60 | 0) >> 2] = Math_fround($17 + $8);
      HEAPF32[($5 + 56 | 0) >> 2] = Math_fround($9 + $15);
      HEAP32[($5 + 140 | 0) >> 2] = 0;
      i64toi32_i32$0 = 1070721925;
      HEAP32[($5 + 64 | 0) >> 2] = 1065353216;
      HEAP32[($5 + 68 | 0) >> 2] = i64toi32_i32$0;
      $7 = Math_fround(3.0);
      break block24;
     }
     block25 : {
      if ($7 != Math_fround(10.0)) {
       break block25
      }
      HEAP32[($4 + 8 | 0) >> 2] = 1086324736;
      $7 = Math_fround(6.0);
     }
     $14 = GOT_data_internal___memory_base;
     $5 = $14 + 1120 | 0;
     HEAPF32[($5 + 76 | 0) >> 2] = Math_fround($13 | 0);
     HEAP32[($5 + 72 | 0) >> 2] = 1074161254;
     $11 = Math_imul($11, 1664525) + 1013904223 | 0;
     HEAP32[($14 + 7044 | 0) >> 2] = $11;
     $13 = $14 + 7056 | 0;
     HEAP32[$13 >> 2] = (HEAP32[$13 >> 2] | 0) + 1 | 0;
     HEAPF32[($5 + 80 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 80 | 0) >> 2]) + Math_fround(1.0));
     block27 : {
      block26 : {
       if (!(Math_fround(Math_abs($7)) < Math_fround(2147483648.0))) {
        break block26
       }
       $13 = ~~$7;
       break block27;
      }
      $13 = -2147483648;
     }
     $3 = 1 << ($13 + -1 | 0) | 0;
     block29 : {
      block28 : {
       $7 = Math_fround(HEAPF32[($5 + 128 | 0) >> 2]);
       if (!(Math_fround(Math_abs($7)) < Math_fround(2147483648.0))) {
        break block28
       }
       $22 = ~~$7;
       break block29;
      }
      $22 = -2147483648;
     }
     HEAPF32[($5 + 128 | 0) >> 2] = Math_fround($3 | $22 | 0 | 0);
     $7 = Math_fround((HEAP32[(($14 + 1072 | 0) + ($13 << 2 | 0) | 0) >> 2] | 0) << ($2 != Math_fround(0.0)) | 0 | 0);
     HEAPF32[($5 + 112 | 0) >> 2] = $7;
     HEAPF32[($4 + 12 | 0) >> 2] = Math_fround(Math_fround(Math_fround(Math_fround(($11 >>> 9 | 0) >>> 0) * Math_fround(1.1920928955078125e-07)) * Math_fround(12.0)) + Math_fround(23.0));
     HEAPF32[($5 + 24 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 24 | 0) >> 2]) + $7);
     $7 = Math_fround(2.0);
     block32 : {
      switch ($13 + -3 | 0 | 0) {
      case 0:
       HEAP32[((GOT_data_internal___memory_base + 1120 | 0) + 120 | 0) >> 2] = 1091567616;
       break block24;
      case 4:
       HEAP32[((GOT_data_internal___memory_base + 1120 | 0) + 116 | 0) >> 2] = 1065353216;
       break block24;
      case 6:
       break block32;
      default:
       break block24;
      };
     }
     HEAP32[((GOT_data_internal___memory_base + 1120 | 0) + 88 | 0) >> 2] = 0;
    }
    $5 = GOT_data_internal___memory_base + 1120 | 0;
    HEAPF32[($5 + 84 | 0) >> 2] = $7;
    HEAPF32[($5 + 108 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 108 | 0) >> 2]) + Math_fround(1.0));
   }
   $5 = GOT_data_internal___memory_base;
   HEAP32[($5 + 7048 | 0) >> 2] = 0;
   HEAP32[(($5 + 1120 | 0) + 16 | 0) >> 2] = 0;
   HEAP32[($5 + 7052 | 0) >> 2] = 0;
   $7 = Math_fround(0.0);
   $10 = Math_fround(0.0);
   $16 = Math_fround(0.0);
  }
  $5 = GOT_data_internal___memory_base + 1120 | 0;
  HEAPF32[($5 + 104 | 0) >> 2] = $7 > Math_fround(.36000001430511475) ? $0 : Math_fround(-.30000001192092896);
  $0 = Math_fround(HEAPF32[($5 + 100 | 0) >> 2]);
  $7 = Math_fround($6 * Math_fround(9.0));
  $7 = $7 > Math_fround(1.0) ? Math_fround(1.0) : $7;
  HEAPF32[($5 + 100 | 0) >> 2] = Math_fround($0 + Math_fround($7 * Math_fround(Math_fround(Math_fround($17 + Math_fround(.3100000023841858)) + Math_fround($10 * Math_fround(-.1850000023841858))) - $0)));
  $0 = Math_fround(HEAPF32[($5 + 96 | 0) >> 2]);
  HEAPF32[($5 + 96 | 0) >> 2] = Math_fround($0 + Math_fround($7 * Math_fround(Math_fround(Math_fround($9 + ($16 > Math_fround(.10000000149011612) ? Math_fround(-1.100000023841858) : Math_fround(1.100000023841858))) + Math_fround($16 * Math_fround(-.10499999672174454))) - $0)));
  $0 = Math_fround($9 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($9 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
  $1059 = Math_fround($0 * $0);
  $0 = Math_fround($17 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($17 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
  $2 = Math_fround(Math_sqrt(Math_fround($1059 + Math_fround($0 * $0))));
  $0 = Math_fround($2 + Math_fround(-4.150000095367432));
  HEAPF32[($5 + 136 | 0) >> 2] = $0 < Math_fround(0.0) ? Math_fround(0.0) : $0;
  block33 : {
   $4 = $2 <= Math_fround(4.150000095367432);
   if (!$4) {
    break block33
   }
   if (Math_fround(HEAPF32[($5 + 132 | 0) >> 2]) != Math_fround(0.0)) {
    break block33
   }
   $5 = GOT_data_internal___memory_base + 1120 | 0;
   HEAP32[($5 + 144 | 0) >> 2] = 0;
   $0 = Math_fround(0.0);
   block37 : {
    block34 : {
     if (Math_fround(HEAPF32[($5 + 64 | 0) >> 2]) == Math_fround(0.0)) {
      break block34
     }
     $13 = GOT_data_internal___memory_base;
     $5 = $13 + 1120 | 0;
     HEAP32[($5 + 124 | 0) >> 2] = 1072483533;
     HEAP32[($5 + 92 | 0) >> 2] = 0;
     HEAP32[($5 + 64 | 0) >> 2] = 0;
     i64toi32_i32$0 = -1082130432;
     HEAP32[($5 + 72 | 0) >> 2] = 0;
     HEAP32[($5 + 76 | 0) >> 2] = i64toi32_i32$0;
     HEAP32[($5 + 52 | 0) >> 2] = -1082130432;
     HEAP32[($5 + 40 | 0) >> 2] = 0;
     HEAPF32[($5 + 20 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 20 | 0) >> 2]) + Math_fround(1.0));
     HEAPF32[($5 + 144 | 0) >> 2] = Math_fround(HEAPF32[($5 + 140 | 0) >> 2]) == Math_fround(0.0) ? Math_fround(350.0) : Math_fround(150.0);
     scatter__();
     HEAPF32[($5 + 108 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 108 | 0) >> 2]) + Math_fround(1.0));
     block36 : {
      block35 : {
       $0 = Math_fround(HEAPF32[($5 + 20 | 0) >> 2]);
       if (!(Math_fround(Math_abs($0)) < Math_fround(2147483648.0))) {
        break block35
       }
       $12 = ~~$0;
       break block36;
      }
      $12 = -2147483648;
     }
     HEAPF32[($5 + 84 | 0) >> 2] = Math_fround((($12 | 0) % (3 | 0) | 0 ? 5 : 6) >>> 0);
     $12 = HEAP32[($13 + 1268 | 0) >> 2] | 0;
     $0 = Math_fround(HEAPF32[($5 + 144 | 0) >> 2]);
     $7 = Math_fround(HEAPF32[($5 + 24 | 0) >> 2]);
     break block37;
    }
    $7 = Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 24 | 0) >> 2]);
    if (!($7 > Math_fround(0.0))) {
     break block37
    }
    $5 = GOT_data_internal___memory_base + 1120 | 0;
    HEAP32[($5 + 84 | 0) >> 2] = 1093664768;
    HEAPF32[($5 + 108 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 108 | 0) >> 2]) + Math_fround(1.0));
   }
   $5 = GOT_data_internal___memory_base + 1120 | 0;
   HEAP32[($5 + 24 | 0) >> 2] = 0;
   HEAPF32[($5 + 28 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 28 | 0) >> 2]) + Math_fround($0 + $7));
  }
  $5 = GOT_data_internal___memory_base + 1120 | 0;
  HEAP32[($5 + 48 | 0) >> 2] = -1082130432;
  HEAPF32[($5 + 132 | 0) >> 2] = $4 ? Math_fround(1.0) : Math_fround(0.0);
  block39 : {
   block38 : {
    if (($12 | 0) >= (1 | 0)) {
     break block38
    }
    $8 = Math_fround(-1.0);
    break block39;
   }
   $4 = GOT_data_internal___memory_base;
   $5 = $4 + 1280 | 0;
   $4 = $4 + 1120 | 0;
   $17 = Math_fround(HEAPF32[($4 + 4 | 0) >> 2]);
   $15 = Math_fround(HEAPF32[$4 >> 2]);
   $4 = 0;
   $9 = Math_fround(2.490000009536743);
   $8 = Math_fround(-1.0);
   label3 : while (1) {
    block40 : {
     if (Math_fround(HEAPF32[($5 + 12 | 0) >> 2]) > Math_fround(0.0)) {
      break block40
     }
     $0 = Math_fround(Math_fround(HEAPF32[$5 >> 2]) - $15);
     $0 = Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
     if (($0 < Math_fround(0.0) ? Math_fround(-$0) : $0) > $9) {
      break block40
     }
     $7 = Math_fround(Math_fround(HEAPF32[($5 + 4 | 0) >> 2]) - $17);
     $7 = Math_fround($7 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($7 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
     if (($7 < Math_fround(0.0) ? Math_fround(-$7) : $7) > $9) {
      break block40
     }
     $0 = Math_fround(Math_sqrt(Math_fround(Math_fround($0 * $0) + Math_fround($7 * $7))));
     if (!($0 < $9)) {
      break block40
     }
     $8 = Math_fround($4 >>> 0);
     HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 48 | 0) >> 2] = $8;
     $9 = $0;
    }
    $5 = $5 + 16 | 0;
    $4 = $4 + 1 | 0;
    if (($12 | 0) != ($4 | 0)) {
     continue label3
    }
    break label3;
   };
  }
  $5 = GOT_data_internal___memory_base + 1120 | 0;
  $17 = Math_fround(HEAPF32[($5 + 36 | 0) >> 2]);
  $0 = Math_fround(HEAPF32[($5 + 64 | 0) >> 2]);
  block46 : {
   block44 : {
    block41 : {
     if ($2 <= Math_fround(4.150000095367432)) {
      break block41
     }
     if ($0 != Math_fround(0.0)) {
      break block41
     }
     if (Math_fround(HEAPF32[($5 + 40 | 0) >> 2]) != Math_fround(0.0)) {
      break block41
     }
     if ($17 != Math_fround(0.0)) {
      break block41
     }
     if (!(Math_fround(HEAPF32[($5 + 16 | 0) >> 2]) > Math_fround(.15000000596046448))) {
      break block41
     }
     if (!($8 >= Math_fround(0.0))) {
      break block41
     }
     $5 = GOT_data_internal___memory_base + 1280 | 0;
     block43 : {
      block42 : {
       if (!(Math_fround(Math_abs($8)) < Math_fround(2147483648.0))) {
        break block42
       }
       $4 = ~~$8;
       break block43;
      }
      $4 = -2147483648;
     }
     $5 = $5 + ($4 << 4 | 0) | 0;
     if (Math_fround(HEAPF32[($5 + 8 | 0) >> 2]) != Math_fround(10.0)) {
      break block41
     }
     $13 = GOT_data_internal___memory_base + 1120 | 0;
     $15 = Math_fround(HEAPF32[$13 >> 2]);
     $9 = Math_fround(HEAPF32[$5 >> 2]);
     $7 = Math_fround($15 - $9);
     $7 = Math_fround($7 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($7 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
     $1296 = Math_fround($7 * $7);
     $8 = Math_fround(HEAPF32[($13 + 4 | 0) >> 2]);
     $2 = Math_fround(HEAPF32[($5 + 4 | 0) >> 2]);
     $7 = Math_fround($8 - $2);
     $7 = Math_fround($7 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($7 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
     if (!(Math_fround(Math_sqrt(Math_fround($1296 + Math_fround($7 * $7)))) < Math_fround(.9399999976158142))) {
      break block41
     }
     HEAP32[($5 + 12 | 0) >> 2] = 1102053376;
     $5 = GOT_data_internal___memory_base + 1120 | 0;
     HEAPF32[($5 + 76 | 0) >> 2] = Math_fround($4 | 0);
     $4 = 0;
     HEAP32[($5 + 112 | 0) >> 2] = 0;
     HEAP32[($5 + 72 | 0) >> 2] = 0;
     HEAP32[($5 + 92 | 0) >> 2] = 0;
     HEAP32[($5 + 140 | 0) >> 2] = 0;
     i64toi32_i32$0 = 1070721925;
     HEAP32[($5 + 64 | 0) >> 2] = 1065353216;
     HEAP32[($5 + 68 | 0) >> 2] = i64toi32_i32$0;
     HEAP32[($5 + 84 | 0) >> 2] = 1077936128;
     HEAP32[($5 + 48 | 0) >> 2] = -1082130432;
     HEAPF32[($5 + 108 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 108 | 0) >> 2]) + Math_fround(1.0));
     $0 = Math_fround($2 - $8);
     HEAPF32[($5 + 60 | 0) >> 2] = Math_fround($8 + Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0))));
     $0 = Math_fround($9 - $15);
     HEAPF32[($5 + 56 | 0) >> 2] = Math_fround($15 + Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0))));
     if (($12 | 0) < (1 | 0)) {
      break block44
     }
     $5 = GOT_data_internal___memory_base + 1280 | 0;
     $9 = Math_fround(2.490000009536743);
     label4 : while (1) {
      block45 : {
       if (Math_fround(HEAPF32[($5 + 12 | 0) >> 2]) > Math_fround(0.0)) {
        break block45
       }
       $0 = Math_fround(Math_fround(HEAPF32[$5 >> 2]) - $15);
       $0 = Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
       if (($0 < Math_fround(0.0) ? Math_fround(-$0) : $0) > $9) {
        break block45
       }
       $7 = Math_fround(Math_fround(HEAPF32[($5 + 4 | 0) >> 2]) - $8);
       $7 = Math_fround($7 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($7 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
       if (($7 < Math_fround(0.0) ? Math_fround(-$7) : $7) > $9) {
        break block45
       }
       $0 = Math_fround(Math_sqrt(Math_fround(Math_fround($0 * $0) + Math_fround($7 * $7))));
       if (!($0 < $9)) {
        break block45
       }
       HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 48 | 0) >> 2] = Math_fround($4 >>> 0);
       $9 = $0;
      }
      $5 = $5 + 16 | 0;
      $4 = $4 + 1 | 0;
      if (($12 | 0) != ($4 | 0)) {
       continue label4
      }
      break block44;
     };
    }
    if ($0 == Math_fround(0.0)) {
     break block46
    }
   }
   $5 = GOT_data_internal___memory_base + 1120 | 0;
   $0 = Math_fround(Math_fround($6 * Math_fround(2.119999885559082)) + Math_fround(HEAPF32[($5 + 92 | 0) >> 2]));
   $0 = $0 > Math_fround(1.0) ? Math_fround(1.0) : $0;
   HEAPF32[($5 + 92 | 0) >> 2] = $0;
   if ($0 < Math_fround(1.0)) {
    break block46
   }
   $5 = GOT_data_internal___memory_base + 1120 | 0;
   $15 = Math_fround(HEAPF32[($5 + 60 | 0) >> 2]);
   $0 = Math_fround(Math_fround(HEAPF32[($5 + 4 | 0) >> 2]) - $15);
   $0 = Math_fround($0 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($0 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
   $1464 = $0;
   $8 = Math_fround(HEAPF32[($5 + 56 | 0) >> 2]);
   $7 = Math_fround(Math_fround(HEAPF32[$5 >> 2]) - $8);
   $7 = Math_fround($7 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($7 / Math_fround(120.0)) + Math_fround(.5)))) * Math_fround(120.0)));
   $0 = Math_fround(Math_sqrt(Math_fround(Math_fround($7 * $7) + Math_fround($0 * $0))));
   $0 = $0 < Math_fround(1.0000000474974513e-03) ? Math_fround(1.0000000474974513e-03) : $0;
   $9 = Math_fround($1464 / $0);
   $7 = Math_fround($7 / $0);
   block47 : {
    $2 = Math_fround(HEAPF32[($5 + 68 | 0) >> 2]);
    if (!($2 > Math_fround(.25999999046325684))) {
     break block47
    }
    if (!($0 < Math_fround(2.700000047683716))) {
     break block47
    }
    $5 = GOT_data_internal___memory_base + 1120 | 0;
    $4 = $0 < Math_fround(.009999999776482582);
    $0 = Math_fround(Math_fround(2.700000047683716) - $0);
    $6 = Math_fround($6 * Math_fround(6.0));
    $0 = $0 < $6 ? $0 : $6;
    HEAPF32[($5 + 60 | 0) >> 2] = Math_fround($15 - Math_fround(($4 ? Math_fround(0.0) : $9) * $0));
    HEAPF32[($5 + 56 | 0) >> 2] = Math_fround($8 - Math_fround(($4 ? Math_fround(1.0) : $7) * $0));
    return;
   }
   $1 = Math_fround(Math_fround(HEAPF32[((GOT_data_internal___memory_base + 1120 | 0) + 20 | 0) >> 2]) * Math_fround(.08500000089406967));
   $1 = Math_fround(($1 > Math_fround(.9200000166893005) ? Math_fround(.9200000166893005) : $1) + Math_fround(5.539999961853027));
   block48 : {
    if (!($0 > Math_fround(9.0))) {
     break block48
    }
    $16 = Math_fround(Math_fround($0 + Math_fround(-9.0)) * Math_fround(.699999988079071));
    $1 = Math_fround(($16 > Math_fround(5.0) ? Math_fround(5.0) : $16) + $1);
   }
   $16 = Math_fround($0 - ($2 > Math_fround(.25999999046325684) ? Math_fround(2.700000047683716) : Math_fround(0.0)));
   $16 = $16 < Math_fround(0.0) ? Math_fround(0.0) : $16;
   block50 : {
    block49 : {
     $5 = GOT_data_internal___memory_base + 1120 | 0;
     $10 = Math_fround(HEAPF32[($5 + 44 | 0) >> 2]);
     $18 = Math_fround($10 * Math_fround(.25));
     if (!(Math_fround(Math_abs($18)) < Math_fround(2147483648.0))) {
      break block49
     }
     $4 = ~~$18;
     break block50;
    }
    $4 = -2147483648;
   }
   $6 = Math_fround($6 * (Math_fround($10 - Math_fround($4 << 2 | 0 | 0)) > Math_fround(3.380000114440918) ? Math_fround($1 + Math_fround(1.649999976158142)) : $1));
   $6 = $6 < $16 ? $6 : $16;
   $15 = Math_fround($15 + Math_fround($9 * $6));
   HEAPF32[($5 + 60 | 0) >> 2] = $15;
   $6 = Math_fround($8 + Math_fround($7 * $6));
   HEAPF32[($5 + 56 | 0) >> 2] = $6;
   if ($2 > Math_fround(0.0)) {
    break block46
   }
   if ($0 > Math_fround(1.340000033378601)) {
    break block46
   }
   if ($17 > Math_fround(.07500000298023224)) {
    break block46
   }
   if (Math_fround(HEAPF32[($5 + 32 | 0) >> 2]) > Math_fround(0.0)) {
    break block46
   }
   $5 = GOT_data_internal___memory_base + 1120 | 0;
   HEAP32[($5 + 68 | 0) >> 2] = 1075503432;
   HEAPF32[($5 + 60 | 0) >> 2] = Math_fround($15 - Math_fround($9 * Math_fround(5.659999847412109)));
   HEAPF32[($5 + 56 | 0) >> 2] = Math_fround($6 - ($0 < Math_fround(.009999999776482582) ? Math_fround(5.659999847412109) : Math_fround($7 * Math_fround(5.659999847412109))));
   block51 : {
    if (Math_fround(HEAPF32[($5 + 116 | 0) >> 2]) == Math_fround(0.0)) {
     break block51
    }
    $5 = GOT_data_internal___memory_base + 1120 | 0;
    HEAP32[($5 + 84 | 0) >> 2] = 1092616192;
    HEAP32[($5 + 116 | 0) >> 2] = 0;
    HEAPF32[($5 + 108 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 108 | 0) >> 2]) + Math_fround(1.0));
    return;
   }
   $5 = GOT_data_internal___memory_base + 1120 | 0;
   i64toi32_i32$0 = 0;
   HEAP32[($5 + 84 | 0) >> 2] = 1082130432;
   HEAP32[($5 + 88 | 0) >> 2] = i64toi32_i32$0;
   HEAPF32[($5 + 140 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 140 | 0) >> 2]) + Math_fround(1.0));
   HEAPF32[($5 + 108 | 0) >> 2] = Math_fround(Math_fround(HEAPF32[($5 + 108 | 0) >> 2]) + Math_fround(1.0));
   block53 : {
    block52 : {
     $0 = Math_fround(HEAPF32[($5 + 24 | 0) >> 2]);
     $6 = Math_fround($0 * Math_fround(.20000000298023224));
     if (!(Math_fround(Math_abs($6)) < Math_fround(2147483648.0))) {
      break block52
     }
     $4 = ~~$6;
     break block53;
    }
    $4 = -2147483648;
   }
   $6 = Math_fround($4 | 0);
   HEAPF32[($5 + 112 | 0) >> 2] = $6;
   HEAPF32[($5 + 24 | 0) >> 2] = Math_fround($0 - $6);
  }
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
  "size": size, 
  "caches": caches, 
  "buildings": buildings, 
  "buildingCount": buildingCount, 
  "span": span, 
  "radius": radius, 
  "start": start, 
  "step": step
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var data = retasmFunc.data;
export var size = retasmFunc.size;
export var caches = retasmFunc.caches;
export var buildings = retasmFunc.buildings;
export var buildingCount = retasmFunc.buildingCount;
export var span = retasmFunc.span;
export var radius = retasmFunc.radius;
export var start = retasmFunc.start;
export var step = retasmFunc.step;
