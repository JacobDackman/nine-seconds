//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof Math.sign === 'undefined') {
  Math.sign = function (x) {
    x = +x; // convert to a number
    if (x === 0 || isNaN(x)) {
      return Number(x);
    }
    return x > 0 ? 1 : -1;
  };
}
//endregion
//region block: imports
var imul_0 = Math.imul;
var isView = ArrayBuffer.isView;
var clz32 = Math.clz32;
var sign = Math.sign;
var hypot = Math.hypot;
//endregion
//region block: pre-declaration
initMetadataForInterface(CharSequence, 'CharSequence');
initMetadataForInterface(Comparable, 'Comparable');
initMetadataForClass(Number_0, 'Number');
initMetadataForInterface(Iterable, 'Iterable');
initMetadataForClass(asIterable$$inlined$Iterable$1, VOID, VOID, VOID, [Iterable]);
initMetadataForCompanion(Companion);
initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
initMetadataForInterface(Collection, 'Collection', VOID, VOID, [Iterable]);
initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
initMetadataForInterface(Entry, 'Entry');
initMetadataForInterface(KtMap, 'Map');
initMetadataForInterface(MutableIterable, 'MutableIterable', VOID, VOID, [Iterable]);
initMetadataForCompanion(Companion_0);
initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_1);
initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
initMetadataForClass(arrayIterator$1);
initMetadataForObject(Digit, 'Digit');
initMetadataForObject(Letter, 'Letter');
initMetadataForInterface(Comparator, 'Comparator');
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection, MutableIterable]);
initMetadataForClass(IteratorImpl, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [Collection, MutableIterable, KtList]);
initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [Collection, MutableIterable, KtSet]);
initMetadataForCompanion(Companion_2);
initMetadataForInterface(RandomAccess, 'RandomAccess');
initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [Collection, MutableIterable, KtList, RandomAccess]);
initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [Collection, MutableIterable]);
initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [Collection, MutableIterable, KtSet]);
initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
initMetadataForClass(HashMapValuesDefault$iterator$1);
initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [Collection, MutableIterable, KtSet]);
initMetadataForCompanion(Companion_3);
initMetadataForClass(Itr, 'Itr');
initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
function containsAllEntries(m) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(m, Collection)) {
      tmp = m.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = m.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var entry = element;
      var tmp_0;
      if (!(entry == null) ? isInterface(entry, Entry) : false) {
        tmp_0 = this.q6(entry);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
initMetadataForInterface(InternalMap, 'InternalMap');
initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [KtMap]);
initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [Collection, MutableIterable, KtSet]);
initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
initMetadataForClass(KClassImpl, 'KClassImpl');
initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
initMetadataForInterface(KProperty1, 'KProperty1');
initMetadataForClass(CharacterCodingException, 'CharacterCodingException', CharacterCodingException_init_$Create$, Exception);
initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_1, VOID, [CharSequence]);
initMetadataForCompanion(Companion_4);
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
initMetadataForCompanion(Companion_5);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
initMetadataForClass(AbstractMap$values$1$iterator$1);
initMetadataForCompanion(Companion_6);
initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
initMetadataForCompanion(Companion_7);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForClass(IndexedValue, 'IndexedValue');
initMetadataForClass(IndexingIterable, 'IndexingIterable', VOID, VOID, [Iterable]);
initMetadataForClass(IndexingIterator, 'IndexingIterator');
initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
initMetadataForObject(NaturalOrderComparator, 'NaturalOrderComparator', VOID, VOID, [Comparator]);
initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, RandomAccess]);
initMetadataForClass(Random, 'Random');
initMetadataForObject(Default, 'Default', VOID, Random);
initMetadataForCompanion(Companion_8);
initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
initMetadataForCompanion(Companion_9);
initMetadataForClass(IntProgression, 'IntProgression', VOID, VOID, [Iterable]);
initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
initMetadataForCompanion(Companion_10);
initMetadataForClass(ClosedDoubleRange, 'ClosedDoubleRange');
initMetadataForObject(State, 'State');
initMetadataForClass(LinesIterator, 'LinesIterator');
initMetadataForClass(DelimitedRangesSequence$iterator$1);
initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
initMetadataForClass(lineSequence$$inlined$Sequence$1);
initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
initMetadataForClass(Pair, 'Pair');
initMetadataForClass(Triple, 'Triple');
initMetadataForClass(BitWriter, 'BitWriter', BitWriter);
initMetadataForClass(BitReader, 'BitReader');
initMetadataForObject(Crews, 'Crews');
initMetadataForClass(Watch, 'Watch', Watch);
initMetadataForClass(GameMap, 'GameMap');
initMetadataForCompanion(Companion_11);
initMetadataForClass(Spot, 'Spot');
initMetadataForClass(Lookout, 'Lookout');
initMetadataForClass(Kind, 'Kind', VOID, Enum);
initMetadataForCompanion(Companion_12);
initMetadataForClass(Moment, 'Moment');
initMetadataForClass(Level, 'Level', VOID, Enum);
initMetadataForCompanion(Companion_13);
initMetadataForClass(QrCode, 'QrCode');
initMetadataForCompanion(Companion_14);
initMetadataForClass(Replay, 'Replay');
initMetadataForObject(Text41, 'Text41');
initMetadataForClass(Runner, 'Runner', VOID, Enum);
initMetadataForCompanion(Companion_15);
initMetadataForClass(Track, 'Track', Track);
initMetadataForCompanion(Companion_16);
initMetadataForClass(World, 'World');
initMetadataForClass(Body, 'Body');
initMetadataForClass(Patch, 'Patch');
initMetadataForClass(Kind_0, 'Kind', VOID, Enum);
initMetadataForClass(Event, 'Event');
initMetadataForClass(Place, 'Place', VOID, Enum);
initMetadataForCompanion(Companion_17);
initMetadataForClass(App, 'App', App);
initMetadataForClass(Entry_0, 'Entry');
initMetadataForCompanion(Companion_18);
initMetadataForClass(Board, 'Board', Board);
initMetadataForCompanion(Companion_19);
initMetadataForClass(Booth, 'Booth', Booth);
initMetadataForCompanion(Companion_20);
initMetadataForClass(Cause, 'Cause');
initMetadataForCompanion(Companion_21);
initMetadataForClass(Clip, 'Clip');
initMetadataForClass(Runner_0, 'Runner');
initMetadataForClass(Puff, 'Puff');
initMetadataForClass(Frame, 'Frame');
initMetadataForClass(Phase, 'Phase', VOID, Enum);
initMetadataForCompanion(Companion_22);
initMetadataForClass(Game, 'Game');
initMetadataForClass(News, 'News', News);
initMetadataForClass(Kind_1, 'Kind', VOID, Enum);
initMetadataForClass(Stick, 'Stick');
initMetadataForCompanion(Companion_23);
initMetadataForClass(Input, 'Input', Input);
initMetadataForCompanion(Companion_24);
initMetadataForClass(Poster, 'Poster');
initMetadataForCompanion(Companion_25);
initMetadataForClass(Reel, 'Reel');
initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Screen, 'Screen');
initMetadataForCompanion(Companion_26);
initMetadataForClass(Staff, 'Staff');
initMetadataForCompanion(Companion_27);
initMetadataForClass(Sound, 'Sound', Sound_init_$Create$);
initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Stage, 'Stage');
initMetadataForObject(Store, 'Store');
//endregion
function CharSequence() {
}
function Comparable() {
}
function Number_0() {
}
function get_indices(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex(_this__u8e3s4));
}
function indexOf(_this__u8e3s4, element) {
  if (element == null) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (_this__u8e3s4[index] == null) {
          return index;
        }
      }
       while (inductionVariable <= last);
  } else {
    var inductionVariable_0 = 0;
    var last_0 = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (equals(element, _this__u8e3s4[index_0])) {
          return index_0;
        }
      }
       while (inductionVariable_0 <= last_0);
  }
  return -1;
}
function get_lastIndex(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function indexOf_0(_this__u8e3s4, element) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (element === _this__u8e3s4[index]) {
        return index;
      }
    }
     while (inductionVariable <= last);
  return -1;
}
function get_indices_0(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex_1(_this__u8e3s4));
}
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function get_lastIndex_1(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_1(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.e(prefix);
  var count = 0;
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  $l$loop: while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    count = count + 1 | 0;
    if (count > 1) {
      buffer.e(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.e(truncated);
  }
  buffer.e(postfix);
  return buffer;
}
function get_indices_1(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex_2(_this__u8e3s4));
}
function max(_this__u8e3s4) {
  // Inline function 'kotlin.collections.isEmpty' call
  if (_this__u8e3s4.length === 0)
    throw NoSuchElementException_init_$Create$();
  var max = _this__u8e3s4[0];
  var inductionVariable = 1;
  var last = get_lastIndex_1(_this__u8e3s4);
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var e = _this__u8e3s4[i];
      if (max < e)
        max = e;
    }
     while (!(i === last));
  return max;
}
function filterNotNull(_this__u8e3s4) {
  return filterNotNullTo(_this__u8e3s4, ArrayList_init_$Create$());
}
function single(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.length) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('Array is empty.');
    case 1:
      tmp = _this__u8e3s4[0];
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
  }
  return tmp;
}
function get_lastIndex_2(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function filterNotNullTo(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (!(element == null)) {
      destination.f(element);
    }
  }
  return destination;
}
function toSet(_this__u8e3s4) {
  switch (_this__u8e3s4.length) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4[0]);
    default:
      return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.length)));
  }
}
function toCollection(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var item = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    destination.f(item);
  }
  return destination;
}
function last(_this__u8e3s4) {
  // Inline function 'kotlin.collections.isEmpty' call
  if (_this__u8e3s4.length === 0)
    throw NoSuchElementException_init_$Create$_0('Array is empty.');
  return _this__u8e3s4[get_lastIndex_0(_this__u8e3s4)];
}
function get_indices_2(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex_3(_this__u8e3s4));
}
function get_lastIndex_3(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function getOrNull(_this__u8e3s4, index) {
  return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
}
function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_1(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.e(prefix);
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    count = count + 1 | 0;
    if (count > 1) {
      buffer.e(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.e(truncated);
  }
  buffer.e(postfix);
  return buffer;
}
function singleOrNull(_this__u8e3s4) {
  return _this__u8e3s4.k() === 1 ? _this__u8e3s4.j(0) : null;
}
function firstOrNull(_this__u8e3s4) {
  return _this__u8e3s4.l() ? null : _this__u8e3s4.j(0);
}
function plus(_this__u8e3s4, element) {
  var result = ArrayList_init_$Create$_0(_this__u8e3s4.k() + 1 | 0);
  result.p(_this__u8e3s4);
  result.f(element);
  return result;
}
function take(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  if (isInterface(_this__u8e3s4, Collection)) {
    if (n >= _this__u8e3s4.k())
      return toList(_this__u8e3s4);
    if (n === 1)
      return listOf(first_0(_this__u8e3s4));
  }
  var count = 0;
  var list = ArrayList_init_$Create$_0(n);
  var _iterator__ex2g4s = _this__u8e3s4.g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    list.f(item);
    count = count + 1 | 0;
    if (count === n)
      break $l$loop;
  }
  return optimizeReadOnlyList(list);
}
function toMutableList(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function sortedWith(_this__u8e3s4, comparator) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.k() <= 1)
      return toList(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sortWith(this_0, comparator);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList_0(_this__u8e3s4);
  sortWith_0(this_1, comparator);
  return this_1;
}
function plus_0(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection)) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.k() + elements.k() | 0);
    result.p(_this__u8e3s4);
    result.p(elements);
    return result;
  } else {
    var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
    addAll(result_0, elements);
    return result_0;
  }
}
function drop(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return toList(_this__u8e3s4);
  var list;
  if (isInterface(_this__u8e3s4, Collection)) {
    var resultSize = _this__u8e3s4.k() - n | 0;
    if (resultSize <= 0)
      return emptyList();
    if (resultSize === 1)
      return listOf(last_1(_this__u8e3s4));
    list = ArrayList_init_$Create$_0(resultSize);
    if (isInterface(_this__u8e3s4, KtList)) {
      if (isInterface(_this__u8e3s4, RandomAccess)) {
        var inductionVariable = n;
        var last = _this__u8e3s4.k();
        if (inductionVariable < last)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            list.f(_this__u8e3s4.j(index));
          }
           while (inductionVariable < last);
      } else {
        // Inline function 'kotlin.collections.iterator' call
        var _iterator__ex2g4s = _this__u8e3s4.q(n);
        while (_iterator__ex2g4s.h()) {
          var item = _iterator__ex2g4s.i();
          list.f(item);
        }
      }
      return list;
    }
  } else {
    list = ArrayList_init_$Create$();
  }
  var count = 0;
  var _iterator__ex2g4s_0 = _this__u8e3s4.g();
  while (_iterator__ex2g4s_0.h()) {
    var item_0 = _iterator__ex2g4s_0.i();
    if (count >= n)
      list.f(item_0);
    else {
      count = count + 1 | 0;
    }
  }
  return optimizeReadOnlyList(list);
}
function toList(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.k()) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.j(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = listOf(tmp_0);
        break;
      default:
        tmp = toMutableList(_this__u8e3s4);
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
}
function getOrNull_0(_this__u8e3s4, index) {
  return (0 <= index ? index < _this__u8e3s4.k() : false) ? _this__u8e3s4.j(index) : null;
}
function last_0(_this__u8e3s4) {
  if (_this__u8e3s4.l())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.j(get_lastIndex_4(_this__u8e3s4));
}
function contains(_this__u8e3s4, element) {
  if (isInterface(_this__u8e3s4, Collection))
    return _this__u8e3s4.r(element);
  return indexOf_1(_this__u8e3s4, element) >= 0;
}
function withIndex(_this__u8e3s4) {
  return new IndexingIterable(withIndex$lambda(_this__u8e3s4));
}
function sum(_this__u8e3s4) {
  var sum = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    sum = sum + element | 0;
  }
  return sum;
}
function first(_this__u8e3s4) {
  if (_this__u8e3s4.l())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.j(0);
}
function dropLast(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return take(_this__u8e3s4, coerceAtLeast(_this__u8e3s4.k() - n | 0, 0));
}
function first_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return first(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return iterator.i();
  }
}
function toMutableList_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList(_this__u8e3s4);
  return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
}
function last_1(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return last_0(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var last = iterator.i();
    while (iterator.h())
      last = iterator.i();
    return last;
  }
}
function indexOf_1(_this__u8e3s4, element) {
  if (isInterface(_this__u8e3s4, KtList))
    return _this__u8e3s4.s(element);
  var index = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    checkIndexOverflow(index);
    if (equals(element, item))
      return index;
    index = index + 1 | 0;
  }
  return -1;
}
function toCollection_0(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    destination.f(item);
  }
  return destination;
}
function single_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return single_1(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var single = iterator.i();
    if (iterator.h())
      throw IllegalArgumentException_init_$Create$_0('Collection has more than one element.');
    return single;
  }
}
function single_1(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.k()) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    case 1:
      tmp = _this__u8e3s4.j(0);
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('List has more than one element.');
  }
  return tmp;
}
function toByteArray(_this__u8e3s4) {
  var result = new Int8Array(_this__u8e3s4.k());
  var index = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    result[_unary__edvuaz] = element;
  }
  return result;
}
function reversed(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.k() <= 1;
  } else {
    tmp = false;
  }
  if (tmp)
    return toList(_this__u8e3s4);
  var list = toMutableList_0(_this__u8e3s4);
  reverse(list);
  return list;
}
function sorted(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.k() <= 1)
      return toList(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sort(this_0);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList_0(_this__u8e3s4);
  sort_0(this_1);
  return this_1;
}
function distinct(_this__u8e3s4) {
  return toList(toMutableSet(_this__u8e3s4));
}
function toMutableSet(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
  } else {
    tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$());
  }
  return tmp;
}
function withIndex$lambda($this_withIndex) {
  return function () {
    return $this_withIndex.g();
  };
}
function until(_this__u8e3s4, to) {
  if (to <= -2147483648)
    return Companion_getInstance_9().t_1;
  return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
}
function downTo(_this__u8e3s4, to) {
  return Companion_instance_10.u(_this__u8e3s4, to, -1);
}
function coerceAtMost(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function coerceAtLeast(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceAtMost_0(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function step(_this__u8e3s4, step) {
  checkStepIsPositive(step > 0, step);
  return Companion_instance_10.u(_this__u8e3s4.v_1, _this__u8e3s4.w_1, _this__u8e3s4.x_1 > 0 ? step : -step | 0);
}
function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function toList_0(_this__u8e3s4) {
  var it = _this__u8e3s4.g();
  if (!it.h())
    return emptyList();
  var element = it.i();
  if (!it.h())
    return listOf(element);
  var dst = ArrayList_init_$Create$();
  dst.f(element);
  while (it.h()) {
    dst.f(it.i());
  }
  return dst;
}
function asIterable(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
}
function asIterable$$inlined$Iterable$1($this_asIterable) {
  this.y_1 = $this_asIterable;
}
protoOf(asIterable$$inlined$Iterable$1).g = function () {
  return this.y_1.g();
};
function drop_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return substring_0(_this__u8e3s4, coerceAtMost(n, _this__u8e3s4.length));
}
function take_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return substring(_this__u8e3s4, 0, coerceAtMost(n, _this__u8e3s4.length));
}
function last_2(_this__u8e3s4) {
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(_this__u8e3s4) === 0)
    throw NoSuchElementException_init_$Create$_0('Char sequence is empty.');
  return charSequenceGet(_this__u8e3s4, get_lastIndex_5(_this__u8e3s4));
}
function dropLast_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return take_0(_this__u8e3s4, coerceAtLeast(_this__u8e3s4.length - n | 0, 0));
}
function chunked(_this__u8e3s4, size) {
  return windowed(_this__u8e3s4, size, size, true);
}
function windowed(_this__u8e3s4, size, step, partialWindows) {
  step = step === VOID ? 1 : step;
  partialWindows = partialWindows === VOID ? false : partialWindows;
  return windowed_0(_this__u8e3s4, size, step, partialWindows, windowed$lambda);
}
function reversed_0(_this__u8e3s4) {
  return StringBuilder_init_$Create$_0(_this__u8e3s4).a1();
}
function windowed_0(_this__u8e3s4, size, step, partialWindows, transform) {
  step = step === VOID ? 1 : step;
  partialWindows = partialWindows === VOID ? false : partialWindows;
  checkWindowSizeStep(size, step);
  var thisSize = charSequenceLength(_this__u8e3s4);
  var resultCapacity = (thisSize / step | 0) + ((thisSize % step | 0) === 0 ? 0 : 1) | 0;
  var result = ArrayList_init_$Create$_0(resultCapacity);
  var index = 0;
  $l$loop: while (0 <= index ? index < thisSize : false) {
    var end = index + size | 0;
    var tmp;
    if (end < 0 || end > thisSize) {
      var tmp_0;
      if (partialWindows) {
        tmp_0 = thisSize;
      } else {
        break $l$loop;
      }
      tmp = tmp_0;
    } else {
      tmp = end;
    }
    var coercedEnd = tmp;
    result.f(transform(charSequenceSubSequence(_this__u8e3s4, index, coercedEnd)));
    index = index + step | 0;
  }
  return result;
}
function windowed$lambda(it) {
  return toString_1(it);
}
function _Char___init__impl__6a9atx(value) {
  return value;
}
function _get_value__a43j40($this) {
  return $this;
}
function _Char___init__impl__6a9atx_0(code) {
  // Inline function 'kotlin.UShort.toInt' call
  var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
  return _Char___init__impl__6a9atx(tmp$ret$0);
}
function Char__compareTo_impl_ypi4mb($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__compareTo_impl_ypi4mb_0($this, other) {
  return Char__compareTo_impl_ypi4mb($this.b1_1, other instanceof Char ? other.b1_1 : THROW_CCE());
}
function Char__plus_impl_qi7pgj($this, other) {
  return numberToChar(_get_value__a43j40($this) + other | 0);
}
function Char__minus_impl_a2frrh($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__toInt_impl_vasixd($this) {
  return _get_value__a43j40($this);
}
function toString($this) {
  // Inline function 'kotlin.js.unsafeCast' call
  return String.fromCharCode(_get_value__a43j40($this));
}
function Char__equals_impl_x6719k($this, other) {
  if (!(other instanceof Char))
    return false;
  return _get_value__a43j40($this) === _get_value__a43j40(other.b1_1);
}
function Char__hashCode_impl_otmys($this) {
  return _get_value__a43j40($this);
}
function Companion() {
  Companion_instance = this;
  this.c1_1 = _Char___init__impl__6a9atx(0);
  this.d1_1 = _Char___init__impl__6a9atx(65535);
  this.e1_1 = _Char___init__impl__6a9atx(55296);
  this.f1_1 = _Char___init__impl__6a9atx(56319);
  this.g1_1 = _Char___init__impl__6a9atx(56320);
  this.h1_1 = _Char___init__impl__6a9atx(57343);
  this.i1_1 = _Char___init__impl__6a9atx(55296);
  this.j1_1 = _Char___init__impl__6a9atx(57343);
  this.k1_1 = 2;
  this.l1_1 = 16;
}
var Companion_instance;
function Companion_getInstance() {
  if (Companion_instance == null)
    new Companion();
  return Companion_instance;
}
function Char(value) {
  Companion_getInstance();
  this.b1_1 = value;
}
protoOf(Char).m1 = function (other) {
  return Char__compareTo_impl_ypi4mb(this.b1_1, other);
};
protoOf(Char).d = function (other) {
  return Char__compareTo_impl_ypi4mb_0(this, other);
};
protoOf(Char).toString = function () {
  return toString(this.b1_1);
};
protoOf(Char).equals = function (other) {
  return Char__equals_impl_x6719k(this.b1_1, other);
};
protoOf(Char).hashCode = function () {
  return Char__hashCode_impl_otmys(this.b1_1);
};
function Collection() {
}
function KtSet() {
}
function KtList() {
}
function Entry() {
}
function KtMap() {
}
function Iterable() {
}
function MutableIterable() {
}
function Companion_0() {
}
var Companion_instance_0;
function Companion_getInstance_0() {
  return Companion_instance_0;
}
function Enum(name, ordinal) {
  this.v1_1 = name;
  this.w1_1 = ordinal;
}
protoOf(Enum).x1 = function (other) {
  return compareTo(this.w1_1, other.w1_1);
};
protoOf(Enum).d = function (other) {
  return this.x1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.v1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_1() {
  Companion_instance_1 = this;
  this.y1_1 = new Long(0, -2147483648);
  this.z1_1 = new Long(-1, 2147483647);
  this.a2_1 = 8;
  this.b2_1 = 64;
}
var Companion_instance_1;
function Companion_getInstance_1() {
  if (Companion_instance_1 == null)
    new Companion_1();
  return Companion_instance_1;
}
function Long(low, high) {
  Companion_getInstance_1();
  Number_0.call(this);
  this.c2_1 = low;
  this.d2_1 = high;
}
protoOf(Long).e2 = function (other) {
  return compare(this, other);
};
protoOf(Long).d = function (other) {
  return this.e2(other instanceof Long ? other : THROW_CCE());
};
protoOf(Long).toString = function () {
  return toStringImpl(this, 10);
};
protoOf(Long).equals = function (other) {
  var tmp;
  if (other instanceof Long) {
    tmp = equalsLong(this, other);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Long).hashCode = function () {
  return hashCode(this);
};
protoOf(Long).valueOf = function () {
  return toNumber(this);
};
function abs(_this__u8e3s4) {
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (_this__u8e3s4 < 0) {
    // Inline function 'kotlin.js.internal.unaryMinus' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = -_this__u8e3s4;
  } else {
    tmp = _this__u8e3s4;
  }
  return tmp;
}
function FunctionAdapter() {
}
function arrayIterator(array) {
  return new arrayIterator$1(array);
}
function booleanArray(size) {
  var tmp0 = 'BooleanArray';
  // Inline function 'withType' call
  var array = fillArrayVal(Array(size), false);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function fillArrayVal(array, initValue) {
  var inductionVariable = 0;
  var last = array.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      array[i] = initValue;
    }
     while (!(i === last));
  return array;
}
function charArray(size) {
  var tmp0 = 'CharArray';
  // Inline function 'withType' call
  var array = new Uint16Array(size);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function booleanArrayOf(arr) {
  var tmp0 = 'BooleanArray';
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'withType' call
  var array = arr.slice();
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function charArrayOf(arr) {
  var tmp0 = 'CharArray';
  // Inline function 'withType' call
  var array = new Uint16Array(arr);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function arrayIterator$1($array) {
  this.h2_1 = $array;
  this.g2_1 = 0;
}
protoOf(arrayIterator$1).h = function () {
  return !(this.g2_1 === this.h2_1.length);
};
protoOf(arrayIterator$1).i = function () {
  var tmp;
  if (!(this.g2_1 === this.h2_1.length)) {
    var _unary__edvuaz = this.g2_1;
    this.g2_1 = _unary__edvuaz + 1 | 0;
    tmp = this.h2_1[_unary__edvuaz];
  } else {
    throw NoSuchElementException_init_$Create$_0('' + this.g2_1);
  }
  return tmp;
};
function get_buf() {
  _init_properties_bitUtils_kt__nfcg4k();
  return buf;
}
var buf;
function get_bufFloat64() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufFloat64;
}
var bufFloat64;
var bufFloat32;
function get_bufInt32() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufInt32;
}
var bufInt32;
function get_lowIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return lowIndex;
}
var lowIndex;
function get_highIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return highIndex;
}
var highIndex;
function getNumberHashCode(obj) {
  _init_properties_bitUtils_kt__nfcg4k();
  // Inline function 'kotlin.js.jsBitwiseOr' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  if ((obj | 0) === obj) {
    return numberToInt(obj);
  }
  get_bufFloat64()[0] = obj;
  return imul_0(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
}
var properties_initialized_bitUtils_kt_i2bo3e;
function _init_properties_bitUtils_kt__nfcg4k() {
  if (!properties_initialized_bitUtils_kt_i2bo3e) {
    properties_initialized_bitUtils_kt_i2bo3e = true;
    buf = new ArrayBuffer(8);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat64 = new Float64Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat32 = new Float32Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufInt32 = new Int32Array(get_buf());
    // Inline function 'kotlin.run' call
    get_bufFloat64()[0] = -1.0;
    lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
    highIndex = 1 - get_lowIndex() | 0;
  }
}
function get_ZERO() {
  _init_properties_boxedLong_kt__v24qrw();
  return ZERO;
}
var ZERO;
function get_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return ONE;
}
var ONE;
function get_NEG_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return NEG_ONE;
}
var NEG_ONE;
function get_MAX_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MAX_VALUE;
}
var MAX_VALUE;
function get_MIN_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MIN_VALUE;
}
var MIN_VALUE;
function get_TWO_PWR_24_() {
  _init_properties_boxedLong_kt__v24qrw();
  return TWO_PWR_24_;
}
var TWO_PWR_24_;
var longArrayClass;
function compare(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (equalsLong(_this__u8e3s4, other)) {
    return 0;
  }
  var thisNeg = isNegative(_this__u8e3s4);
  var otherNeg = isNegative(other);
  return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
}
function convertToInt(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.c2_1;
}
function toNumber(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.d2_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
}
function toStringImpl(_this__u8e3s4, radix) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return '0';
  }
  if (isNegative(_this__u8e3s4)) {
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      var radixLong = fromInt(radix);
      var div = divide(_this__u8e3s4, radixLong);
      var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
      var tmp = toStringImpl(div, radix);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      return tmp + rem.toString(radix);
    } else {
      return '-' + toStringImpl(negate(_this__u8e3s4), radix);
    }
  }
  var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
  var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
  var rem_0 = _this__u8e3s4;
  var result = '';
  while (true) {
    var remDiv = divide(rem_0, radixToPower);
    var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var digits = intval.toString(radix);
    rem_0 = remDiv;
    if (isZero(rem_0)) {
      return digits + result;
    } else {
      while (digits.length < digitsPerTime) {
        digits = '0' + digits;
      }
      result = digits + result;
    }
  }
}
function equalsLong(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.d2_1 === other.d2_1 && _this__u8e3s4.c2_1 === other.c2_1;
}
function hashCode(l) {
  _init_properties_boxedLong_kt__v24qrw();
  return l.c2_1 ^ l.d2_1;
}
function fromInt(value) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.d2_1 < 0;
}
function subtract(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(_this__u8e3s4, negate(other));
}
function getLowBitsUnsigned(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.c2_1 >= 0 ? _this__u8e3s4.c2_1 : 4.294967296E9 + _this__u8e3s4.c2_1;
}
function isZero(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.d2_1 === 0 && _this__u8e3s4.c2_1 === 0;
}
function multiply(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  } else if (isZero(other)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = multiply(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(multiply(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(multiply(_this__u8e3s4, negate(other)));
  }
  if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
    return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
  }
  var a48 = _this__u8e3s4.d2_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.d2_1 & 65535;
  var a16 = _this__u8e3s4.c2_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.c2_1 & 65535;
  var b48 = other.d2_1 >>> 16 | 0;
  var b32 = other.d2_1 & 65535;
  var b16 = other.c2_1 >>> 16 | 0;
  var b00 = other.c2_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + imul_0(a00, b00) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + imul_0(a16, b00) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c16 = c16 + imul_0(a00, b16) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + imul_0(a32, b00) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a16, b16) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a00, b32) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (((imul_0(a48, b00) + imul_0(a32, b16) | 0) + imul_0(a16, b32) | 0) + imul_0(a00, b48) | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function negate(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(invert(_this__u8e3s4), new Long(1, 0));
}
function fromNumber(value) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isNaN_0(value)) {
    return get_ZERO();
  } else if (value <= -9.223372036854776E18) {
    return get_MIN_VALUE();
  } else if (value + 1 >= 9.223372036854776E18) {
    return get_MAX_VALUE();
  } else if (value < 0) {
    return negate(fromNumber(-value));
  } else {
    var twoPwr32 = 4.294967296E9;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp = value % twoPwr32 | 0;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp$ret$1 = value / twoPwr32 | 0;
    return new Long(tmp, tmp$ret$1);
  }
}
function add(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  var a48 = _this__u8e3s4.d2_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.d2_1 & 65535;
  var a16 = _this__u8e3s4.c2_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.c2_1 & 65535;
  var b48 = other.d2_1 >>> 16 | 0;
  var b32 = other.d2_1 & 65535;
  var b16 = other.c2_1 >>> 16 | 0;
  var b00 = other.c2_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + (a00 + b00 | 0) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + (a16 + b16 | 0) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + (a32 + b32 | 0) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (a48 + b48 | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function isOdd(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return (_this__u8e3s4.c2_1 & 1) === 1;
}
function lessThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) < 0;
}
function invert(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(~_this__u8e3s4.c2_1, ~_this__u8e3s4.d2_1);
}
function divide(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(other)) {
    throw Exception_init_$Create$_0('division by zero');
  } else if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
      return get_MIN_VALUE();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ONE();
    } else {
      var halfThis = shiftRight(_this__u8e3s4, 1);
      var approx = shiftLeft(divide(halfThis, other), 1);
      if (equalsLong(approx, get_ZERO())) {
        return isNegative(other) ? get_ONE() : get_NEG_ONE();
      } else {
        var rem = subtract(_this__u8e3s4, multiply(other, approx));
        return add(approx, divide(rem, other));
      }
    }
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = divide(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(divide(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(divide(_this__u8e3s4, negate(other)));
  }
  var res = get_ZERO();
  var rem_0 = _this__u8e3s4;
  while (greaterThanOrEqual(rem_0, other)) {
    var approxDouble = toNumber(rem_0) / toNumber(other);
    var approx2 = Math.max(1.0, Math.floor(approxDouble));
    var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
    var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
    var approxRes = fromNumber(approx2);
    var approxRem = multiply(approxRes, other);
    while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
      approx2 = approx2 - delta;
      approxRes = fromNumber(approx2);
      approxRem = multiply(approxRes, other);
    }
    if (isZero(approxRes)) {
      approxRes = get_ONE();
    }
    res = add(res, approxRes);
    rem_0 = subtract(rem_0, approxRem);
  }
  return res;
}
function shiftRight(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.c2_1 >>> numBits_0 | 0 | _this__u8e3s4.d2_1 << (32 - numBits_0 | 0), _this__u8e3s4.d2_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.d2_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.d2_1 >= 0 ? 0 : -1);
    }
  }
}
function shiftLeft(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.c2_1 << numBits_0, _this__u8e3s4.d2_1 << numBits_0 | (_this__u8e3s4.c2_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.c2_1 << (numBits_0 - 32 | 0));
    }
  }
}
function greaterThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) > 0;
}
function greaterThanOrEqual(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) >= 0;
}
function isLongArray(a) {
  _init_properties_boxedLong_kt__v24qrw();
  return isJsArray(a) && a.$type$ === 'LongArray';
}
function longArrayClass$lambda(it) {
  _init_properties_boxedLong_kt__v24qrw();
  return !(it == null) ? isLongArray(it) : false;
}
var properties_initialized_boxedLong_kt_lfwt2;
function _init_properties_boxedLong_kt__v24qrw() {
  if (!properties_initialized_boxedLong_kt_lfwt2) {
    properties_initialized_boxedLong_kt_lfwt2 = true;
    ZERO = fromInt(0);
    ONE = fromInt(1);
    NEG_ONE = fromInt(-1);
    MAX_VALUE = new Long(-1, 2147483647);
    MIN_VALUE = new Long(0, -2147483648);
    TWO_PWR_24_ = fromInt(16777216);
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp = Array;
    longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
  }
}
function charSequenceGet(a, index) {
  var tmp;
  if (isString(a)) {
    tmp = charCodeAt(a, index);
  } else {
    tmp = a.b(index);
  }
  return tmp;
}
function isString(a) {
  return typeof a === 'string';
}
function charCodeAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.charCodeAt(index);
}
function charSequenceLength(a) {
  var tmp;
  if (isString(a)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = a.length;
  } else {
    tmp = a.a();
  }
  return tmp;
}
function charSequenceSubSequence(a, startIndex, endIndex) {
  var tmp;
  if (isString(a)) {
    tmp = substring(a, startIndex, endIndex);
  } else {
    tmp = a.c(startIndex, endIndex);
  }
  return tmp;
}
function arrayToString(array) {
  return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
}
function contentEqualsInternal(_this__u8e3s4, other) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = _this__u8e3s4;
  // Inline function 'kotlin.js.asDynamic' call
  var b = other;
  if (a === b)
    return true;
  if (a == null || b == null || !isArrayish(b) || a.length != b.length)
    return false;
  var inductionVariable = 0;
  var last = a.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals(a[i], b[i])) {
        return false;
      }
    }
     while (inductionVariable < last);
  return true;
}
function contentHashCodeInternal(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = _this__u8e3s4;
  if (a == null)
    return 0;
  var result = 1;
  var inductionVariable = 0;
  var last = a.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      result = imul_0(result, 31) + hashCode_0(a[i]) | 0;
    }
     while (inductionVariable < last);
  return result;
}
function arrayToString$lambda(it) {
  return toString_1(it);
}
function compareTo(a, b) {
  var tmp;
  switch (typeof a) {
    case 'number':
      var tmp_0;
      if (typeof b === 'number') {
        tmp_0 = doubleCompareTo(a, b);
      } else {
        if (b instanceof Long) {
          tmp_0 = doubleCompareTo(a, toNumber(b));
        } else {
          tmp_0 = primitiveCompareTo(a, b);
        }
      }

      tmp = tmp_0;
      break;
    case 'string':
    case 'boolean':
    case 'bigint':
      tmp = primitiveCompareTo(a, b);
      break;
    default:
      tmp = compareToDoNotIntrinsicify(a, b);
      break;
  }
  return tmp;
}
function doubleCompareTo(a, b) {
  var tmp;
  if (a < b) {
    tmp = -1;
  } else if (a > b) {
    tmp = 1;
  } else if (a === b) {
    var tmp_0;
    if (a !== 0) {
      tmp_0 = 0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      var ia = 1 / a;
      var tmp_1;
      // Inline function 'kotlin.js.asDynamic' call
      if (ia === 1 / b) {
        tmp_1 = 0;
      } else {
        if (ia < 0) {
          tmp_1 = -1;
        } else {
          tmp_1 = 1;
        }
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else if (a !== a) {
    tmp = b !== b ? 0 : 1;
  } else {
    tmp = -1;
  }
  return tmp;
}
function primitiveCompareTo(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function compareToDoNotIntrinsicify(a, b) {
  return a.d(b);
}
function identityHashCode(obj) {
  return getObjectHashCode(obj);
}
function objectCreate(proto) {
  proto = proto === VOID ? null : proto;
  return Object.create(proto);
}
function defineProp(obj, name, getter, setter, enumerable) {
  return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
}
function getObjectHashCode(obj) {
  // Inline function 'kotlin.js.jsIn' call
  if (!('kotlinHashCodeValue$' in obj)) {
    var hash = calculateRandomHash();
    var descriptor = new Object();
    descriptor.value = hash;
    descriptor.enumerable = false;
    Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
  }
  // Inline function 'kotlin.js.unsafeCast' call
  return obj['kotlinHashCodeValue$'];
}
function calculateRandomHash() {
  // Inline function 'kotlin.js.jsBitwiseOr' call
  return Math.random() * 4.294967296E9 | 0;
}
function toString_1(o) {
  var tmp;
  if (o == null) {
    tmp = 'null';
  } else if (isArrayish(o)) {
    tmp = '[...]';
  } else if (!(typeof o.toString === 'function')) {
    tmp = anyToString(o);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = o.toString();
  }
  return tmp;
}
function anyToString(o) {
  return Object.prototype.toString.call(o);
}
function equals(obj1, obj2) {
  if (obj1 == null) {
    return obj2 == null;
  }
  if (obj2 == null) {
    return false;
  }
  if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
    return obj1.equals(obj2);
  }
  if (obj1 !== obj1) {
    return obj2 !== obj2;
  }
  if (typeof obj1 === 'number' && typeof obj2 === 'number') {
    var tmp;
    if (obj1 === obj2) {
      var tmp_0;
      if (obj1 !== 0) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp_1 = 1 / obj1;
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = tmp_1 === 1 / obj2;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  if (isCallableReference(obj1) && isCallableReference(obj2)) {
    if (obj1 === obj2)
      return true;
    if (obj1.$id != obj2.$id)
      return false;
    if (obj1.$flags != obj2.$flags)
      return false;
    if (obj1.$arity != obj2.$arity)
      return false;
    if (obj1.$bound == null && obj2.$bound == null)
      return true;
    if (obj1.$bound === obj2.$bound)
      return true;
    if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
      return false;
    // Inline function 'kotlin.js.unsafeCast' call
    var bound1 = obj1.$bound;
    // Inline function 'kotlin.js.unsafeCast' call
    var bound2 = obj2.$bound;
    return contentEqualsInternal(bound1, bound2);
  }
  return obj1 === obj2;
}
function hashCode_0(obj) {
  if (obj == null)
    return 0;
  var typeOf = typeof obj;
  var tmp;
  switch (typeOf) {
    case 'object':
      tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
      break;
    case 'function':
      tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
      break;
    case 'number':
      tmp = getNumberHashCode(obj);
      break;
    case 'boolean':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBooleanHashCode(obj);
      break;
    case 'string':
      tmp = getStringHashCode(String(obj));
      break;
    case 'bigint':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBigIntHashCode(obj);
      break;
    case 'symbol':
      tmp = getSymbolHashCode(obj);
      break;
    default:
      tmp = function () {
        throw new Error('Unexpected typeof `' + typeOf + '`');
      }();
      break;
  }
  return tmp;
}
function getCallableReferenceHashCode(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  var hash = obj.$flags;
  hash = imul_0(31, hash) + hashCode_0(obj.$id) | 0;
  var tmp = imul_0(31, hash);
  var tmp0_elvis_lhs = obj.$arity;
  // Inline function 'kotlin.js.unsafeCast' call
  hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
  var bound = obj.$bound;
  if (bound != null && isJsArray(bound)) {
    // Inline function 'kotlin.js.unsafeCast' call
    var boundArray = bound;
    hash = imul_0(31, hash) + contentHashCodeInternal(boundArray) | 0;
  }
  return hash;
}
function getBooleanHashCode(value) {
  return value ? 1231 : 1237;
}
function getStringHashCode(str) {
  var hash = 0;
  var length = str.length;
  var inductionVariable = 0;
  var last = length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      var code = str.charCodeAt(i);
      hash = imul_0(hash, 31) + code | 0;
    }
     while (!(i === last));
  return hash;
}
function getBigIntHashCode(value) {
  var shiftNumber = BigInt(32);
  var mask = BigInt(4.294967295E9);
  var bigNumber = abs(value);
  var hashCode = 0;
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (value < 0) {
    tmp = -1;
  } else {
    tmp = 1;
  }
  var signum = tmp;
  $l$loop: while (true) {
    // Inline function 'kotlin.js.internal.isZero' call
    if (!!(bigNumber == 0)) {
      break $l$loop;
    }
    // Inline function 'kotlin.js.internal.and' call
    // Inline function 'kotlin.js.jsBitwiseAnd' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.internal.toNumber' call
    var self_0 = bigNumber & mask;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var chunk = Number(self_0);
    hashCode = imul_0(31, hashCode) + chunk | 0;
    // Inline function 'kotlin.js.internal.shr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bigNumber = bigNumber >> shiftNumber;
  }
  return imul_0(hashCode, signum);
}
function getSymbolHashCode(value) {
  var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
  var cachedHashCode = hashCodeMap.get(value);
  if (cachedHashCode !== VOID)
    return cachedHashCode;
  var hash = calculateRandomHash();
  hashCodeMap.set(value, hash);
  return hash;
}
function symbolIsSharable(symbol) {
  return Symbol.keyFor(symbol) != VOID;
}
function getSymbolMap() {
  if (symbolMap === VOID) {
    symbolMap = new Map();
  }
  return symbolMap;
}
function getSymbolWeakMap() {
  if (symbolWeakMap === VOID) {
    symbolWeakMap = new WeakMap();
  }
  return symbolWeakMap;
}
var symbolMap;
var symbolWeakMap;
function boxIntrinsic(x) {
  // Inline function 'kotlin.error' call
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function unboxIntrinsic(x) {
  // Inline function 'kotlin.error' call
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function captureStack(instance, constructorFunction) {
  if (Error.captureStackTrace != null) {
    Error.captureStackTrace(instance, constructorFunction);
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    instance.stack = (new Error()).stack;
  }
}
function protoOf(constructor) {
  return constructor.prototype;
}
function defineMessage(message, cause) {
  var tmp;
  if (isUndefined(message)) {
    var tmp_0;
    if (isUndefined(cause)) {
      tmp_0 = message;
    } else {
      var tmp1_elvis_lhs = cause == null ? null : cause.toString();
      tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
    }
    tmp = tmp_0;
  } else {
    tmp = message == null ? VOID : message;
  }
  return tmp;
}
function isUndefined(value) {
  return value === VOID;
}
function extendThrowable(this_, message, cause) {
  defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
  defineFieldOnInstance(this_, 'cause', cause);
  defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
}
function defineFieldOnInstance(this_, name, value) {
  Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
}
function noWhenBranchMatchedException() {
  throw NoWhenBranchMatchedException_init_$Create$();
}
function THROW_NPE() {
  throw NullPointerException_init_$Create$();
}
function THROW_CCE() {
  throw ClassCastException_init_$Create$();
}
function ensureNotNull(v) {
  var tmp;
  if (v == null) {
    THROW_NPE();
  } else {
    tmp = v;
  }
  return tmp;
}
function jsGenerateInterfaceSymbol() {
  return generateInterfaceSymbolById();
}
function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
  var undef = VOID;
  return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
}
function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'class';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  if (!(parent == null)) {
    ctor.prototype = Object.create(parent.prototype);
    ctor.prototype.constructor = ctor;
  }
  var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
  ctor.$metadata$ = metadata;
  var prototype = ctor.prototype;
  if (!(interfaces == null)) {
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      Object.assign(prototype, i.prototype);
      prototype[i.Symbol] = true;
    }
  }
  if (kind === 'interface') {
    ctor.Symbol = generateInterfaceSymbolById();
  }
}
function generateInterfaceSymbolById() {
  return '#__interface_' + generateInterfaceId();
}
function generateInterfaceId() {
  if (globalInterfaceId === VOID) {
    globalInterfaceId = 0;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  globalInterfaceId = globalInterfaceId + 1 | 0;
  return globalInterfaceId;
}
var globalInterfaceId;
function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'object';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'interface';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
  initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function primitiveArrayConcat(args) {
  var size_local = 0;
  var inductionVariable = 0;
  var last = args.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = size_local;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      size_local = tmp + args[i].length | 0;
    }
     while (!(i === last));
  var a = args[0];
  // Inline function 'kotlin.js.unsafeCast' call
  var result = new a.constructor(size_local);
  // Inline function 'kotlin.js.asDynamic' call
  if (a.$type$ != null) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'withType' call
    result.$type$ = a.$type$;
  }
  size_local = 0;
  var inductionVariable_0 = 0;
  var last_0 = args.length - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var arr = args[i_0];
      var inductionVariable_1 = 0;
      var last_1 = arr.length - 1 | 0;
      if (inductionVariable_1 <= last_1)
        do {
          var j = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var _unary__edvuaz = size_local;
          size_local = _unary__edvuaz + 1 | 0;
          result[_unary__edvuaz] = arr[j];
        }
         while (!(j === last_1));
    }
     while (!(i_0 === last_0));
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return result;
}
function toByte(a) {
  // Inline function 'kotlin.js.unsafeCast' call
  return a << 24 >> 24;
}
function numberToInt(a) {
  var tmp;
  if (a instanceof Long) {
    tmp = convertToInt(a);
  } else {
    tmp = doubleToInt(a);
  }
  return tmp;
}
function doubleToInt(a) {
  var tmp;
  if (a > 2147483647) {
    tmp = 2147483647;
  } else if (a < -2147483648) {
    tmp = -2147483648;
  } else {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    tmp = a | 0;
  }
  return tmp;
}
function toShort(a) {
  // Inline function 'kotlin.js.unsafeCast' call
  return a << 16 >> 16;
}
function numberToChar(a) {
  // Inline function 'kotlin.toUShort' call
  var this_0 = numberToInt(a);
  var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
  return _Char___init__impl__6a9atx_0(tmp$ret$0);
}
function numberRangeToNumber(start, endInclusive) {
  return new IntRange(start, endInclusive);
}
function get_propertyRefClassMetadataCache() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return propertyRefClassMetadataCache;
}
var propertyRefClassMetadataCache;
function metadataObject() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
}
function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  getter.get = getter;
  getter.set = setter;
  getter.callableName = name;
  // Inline function 'kotlin.js.unsafeCast' call
  return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
}
function getPropertyRefClass(obj, metadata, superType) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  obj.$metadata$ = metadata;
  obj.constructor = obj;
  var symbol = superType.Symbol;
  if (symbol != null) {
    // Inline function 'kotlin.js.asDynamic' call
    obj[symbol] = true;
  }
  Object.assign(obj, superType.prototype);
  return obj;
}
function getKPropMetadata(paramCount, setter) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
}
function constructCallableReference(callable, arity, flags, signatureId, name, bounds) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  callable.callableName = name;
  callable.$flags = flags;
  callable.$arity = arity;
  callable.$id = signatureId;
  callable.$bound = bounds;
  return callable;
}
var properties_initialized_reflectRuntime_kt_inkhwd;
function _init_properties_reflectRuntime_kt__5r4uu3() {
  if (!properties_initialized_reflectRuntime_kt_inkhwd) {
    properties_initialized_reflectRuntime_kt_inkhwd = true;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
  }
}
function isArrayish(o) {
  return isJsArray(o) || isView(o);
}
function isJsArray(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Array.isArray(obj);
}
function isCallableReference(value) {
  return typeof value === 'function' && value.$flags != null && value.$arity != null;
}
function isInterface(obj, iface) {
  return obj[iface.Symbol] === true;
}
function isArray(obj) {
  var tmp;
  if (isJsArray(obj)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = !obj.$type$;
  } else {
    tmp = false;
  }
  return tmp;
}
function isNumber(a) {
  var tmp;
  if (typeof a === 'number') {
    tmp = true;
  } else {
    tmp = a instanceof Long;
  }
  return tmp;
}
function isComparable(value) {
  var type = typeof value;
  return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
}
function isCharSequence(value) {
  return typeof value === 'string' || isInterface(value, CharSequence);
}
function get_VOID() {
  _init_properties_void_kt__3zg9as();
  return VOID;
}
var VOID;
var properties_initialized_void_kt_e4ret2;
function _init_properties_void_kt__3zg9as() {
  if (!properties_initialized_void_kt_e4ret2) {
    properties_initialized_void_kt_e4ret2 = true;
    VOID = void 0;
  }
}
function copyOf(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var size = _this__u8e3s4.length;
  var tmp;
  if (newSize < 16 || size < 16) {
    tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
  } else if (newSize > size) {
    // Inline function 'kotlin.also' call
    var this_0 = new Int32Array(newSize);
    // Inline function 'kotlin.js.asDynamic' call
    this_0.set(_this__u8e3s4);
    tmp = this_0;
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.slice(0, newSize);
  }
  return tmp;
}
function copyOf_0(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return arrayCopyResize(_this__u8e3s4, newSize, null);
}
function copyOf_1(_this__u8e3s4) {
  var tmp0 = 'BooleanArray';
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'withType' call
  var array = _this__u8e3s4.slice();
  array.$type$ = tmp0;
  return array;
}
function fill(_this__u8e3s4, element, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
  Companion_instance_5.j2(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(element, fromIndex, toIndex);
}
function asList(_this__u8e3s4) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return new ArrayList(_this__u8e3s4);
}
function sortWith(_this__u8e3s4, comparator) {
  if (_this__u8e3s4.length > 1) {
    sortArrayWith(_this__u8e3s4, comparator);
  }
}
function copyOf_2(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var size = _this__u8e3s4.length;
  var tmp;
  if (newSize < 16 || size < 16) {
    tmp = fillFrom(_this__u8e3s4, new Int8Array(newSize));
  } else if (newSize > size) {
    // Inline function 'kotlin.also' call
    var this_0 = new Int8Array(newSize);
    // Inline function 'kotlin.js.asDynamic' call
    this_0.set(_this__u8e3s4);
    tmp = this_0;
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.slice(0, newSize);
  }
  return tmp;
}
function contentEquals(_this__u8e3s4, other) {
  return contentEqualsInternal(_this__u8e3s4, other);
}
function contentHashCode(_this__u8e3s4) {
  return contentHashCodeInternal(_this__u8e3s4);
}
function copyOfRange(_this__u8e3s4, fromIndex, toIndex) {
  Companion_instance_5.j2(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.slice(fromIndex, toIndex);
}
function sort(_this__u8e3s4) {
  if (_this__u8e3s4.length > 1) {
    sortArray(_this__u8e3s4);
  }
}
function decodeVarLenBase64(base64, fromBase64, resultLength) {
  var result = new Int32Array(resultLength);
  var index = 0;
  var int = 0;
  var shift = 0;
  var inductionVariable = 0;
  var last = base64.length;
  while (inductionVariable < last) {
    var char = charCodeAt(base64, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    // Inline function 'kotlin.code' call
    var sixBit = fromBase64[Char__toInt_impl_vasixd(char)];
    int = int | (sixBit & 31) << shift;
    if (sixBit < 32) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = int;
      int = 0;
      shift = 0;
    } else {
      shift = shift + 5 | 0;
    }
  }
  return result;
}
function reverse(_this__u8e3s4) {
  var midPoint = (_this__u8e3s4.k() / 2 | 0) - 1 | 0;
  if (midPoint < 0)
    return Unit_instance;
  var reverseIndex = get_lastIndex_4(_this__u8e3s4);
  var inductionVariable = 0;
  if (inductionVariable <= midPoint)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = _this__u8e3s4.j(index);
      _this__u8e3s4.k2(index, _this__u8e3s4.j(reverseIndex));
      _this__u8e3s4.k2(reverseIndex, tmp);
      reverseIndex = reverseIndex - 1 | 0;
    }
     while (!(index === midPoint));
}
function digitToIntImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Digit_getInstance().l2_1, ch);
  var diff = ch - Digit_getInstance().l2_1[index] | 0;
  return diff < 10 ? diff : -1;
}
function binarySearchRange(array, needle) {
  var bottom = 0;
  var top = array.length - 1 | 0;
  var middle = -1;
  var value = 0;
  while (bottom <= top) {
    middle = (bottom + top | 0) / 2 | 0;
    value = array[middle];
    if (needle > value)
      bottom = middle + 1 | 0;
    else if (needle === value)
      return middle;
    else
      top = middle - 1 | 0;
  }
  return middle - (needle < value ? 1 : 0) | 0;
}
function Digit() {
  Digit_instance = this;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.l2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
}
var Digit_instance;
function Digit_getInstance() {
  if (Digit_instance == null)
    new Digit();
  return Digit_instance;
}
function isDigitImpl(_this__u8e3s4) {
  return digitToIntImpl(_this__u8e3s4) >= 0;
}
function isLetterImpl(_this__u8e3s4) {
  return !(getLetterType(_this__u8e3s4) === 0);
}
function getLetterType(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Letter_getInstance().m2_1, ch);
  var rangeStart = Letter_getInstance().m2_1[index];
  var rangeEnd = (rangeStart + Letter_getInstance().n2_1[index] | 0) - 1 | 0;
  var code = Letter_getInstance().o2_1[index];
  if (ch > rangeEnd) {
    return 0;
  }
  var lastTwoBits = code & 3;
  if (lastTwoBits === 0) {
    var shift = 2;
    var threshold = rangeStart;
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        threshold = threshold + (code >> shift & 127) | 0;
        if (threshold > ch) {
          return 3;
        }
        shift = shift + 7 | 0;
        threshold = threshold + (code >> shift & 127) | 0;
        if (threshold > ch) {
          return 0;
        }
        shift = shift + 7 | 0;
      }
       while (inductionVariable <= 1);
    return 3;
  }
  if (code <= 7) {
    return lastTwoBits;
  }
  var distance = ch - rangeStart | 0;
  var shift_0 = code <= 31 ? distance % 2 | 0 : distance;
  return code >> imul_0(2, shift_0) & 3;
}
function Letter() {
  Letter_instance = this;
  var toBase64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  var fromBase64 = new Int32Array(128);
  var inductionVariable = 0;
  var last = charSequenceLength(toBase64) - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.code' call
      var this_0 = charCodeAt(toBase64, i);
      fromBase64[Char__toInt_impl_vasixd(this_0)] = i;
    }
     while (inductionVariable <= last);
  var rangeStartDiff = 'hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD';
  var diff = decodeVarLenBase64(rangeStartDiff, fromBase64, 222);
  var start = new Int32Array(diff.length);
  var inductionVariable_0 = 0;
  var last_0 = diff.length - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (i_0 === 0) {
        start[i_0] = diff[i_0];
      } else {
        start[i_0] = start[i_0 - 1 | 0] + diff[i_0] | 0;
      }
    }
     while (inductionVariable_0 <= last_0);
  this.m2_1 = start;
  var rangeLength = 'aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL';
  this.n2_1 = decodeVarLenBase64(rangeLength, fromBase64, 222);
  var rangeCategory = 'GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB';
  this.o2_1 = decodeVarLenBase64(rangeCategory, fromBase64, 222);
}
var Letter_instance;
function Letter_getInstance() {
  if (Letter_instance == null)
    new Letter();
  return Letter_instance;
}
function isWhitespaceImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
}
function Comparator() {
}
function isNaN_0(_this__u8e3s4) {
  return !(_this__u8e3s4 === _this__u8e3s4);
}
function takeHighestOneBit(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4 === 0) {
    tmp = 0;
  } else {
    // Inline function 'kotlin.countLeadingZeroBits' call
    tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
  }
  return tmp;
}
function Unit() {
}
protoOf(Unit).toString = function () {
  return 'kotlin.Unit';
};
var Unit_instance;
function Unit_getInstance() {
  return Unit_instance;
}
function copyToArray(collection) {
  var tmp;
  // Inline function 'kotlin.js.asDynamic' call
  if (collection.toArray !== undefined) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = collection.toArray();
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = collectionToArray(collection);
  }
  return tmp;
}
function checkIndexOverflow(index) {
  if (index < 0) {
    throwIndexOverflow();
  }
  return index;
}
function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
  Companion_instance_5.j2(startIndex, endIndex, source.length);
  var rangeSize = endIndex - startIndex | 0;
  Companion_instance_5.j2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
  if (isView(destination) && isView(source)) {
    // Inline function 'kotlin.js.asDynamic' call
    var subrange = source.subarray(startIndex, endIndex);
    // Inline function 'kotlin.js.asDynamic' call
    destination.set(subrange, destinationOffset);
  } else {
    if (!(source === destination) || destinationOffset <= startIndex) {
      var inductionVariable = 0;
      if (inductionVariable < rangeSize)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          destination[destinationOffset + index | 0] = source[startIndex + index | 0];
        }
         while (inductionVariable < rangeSize);
    } else {
      var inductionVariable_0 = rangeSize - 1 | 0;
      if (0 <= inductionVariable_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
        }
         while (0 <= inductionVariable_0);
    }
  }
}
function collectionToArray(collection) {
  return collectionToArrayCommonImpl(collection);
}
function listOf(element) {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = [element];
  return new ArrayList(tmp$ret$0);
}
function mapCapacity(expectedSize) {
  return expectedSize;
}
function sortWith_0(_this__u8e3s4, comparator) {
  collectionsSort(_this__u8e3s4, comparator);
}
function checkCountOverflow(count) {
  if (count < 0) {
    throwCountOverflow();
  }
  return count;
}
function collectionsSort(list, comparator) {
  if (list.k() <= 1)
    return Unit_instance;
  var array = copyToArray(list);
  sortArrayWith(array, comparator);
  var inductionVariable = 0;
  var last = array.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.k2(i, array[i]);
    }
     while (inductionVariable < last);
}
function setOf(element) {
  return hashSetOf([element]);
}
function sort_0(_this__u8e3s4) {
  collectionsSort(_this__u8e3s4, naturalOrder());
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).p2 = function (element) {
  this.q2();
  var iterator = this.g();
  while (iterator.h()) {
    if (equals(iterator.i(), element)) {
      iterator.r2();
      return true;
    }
  }
  return false;
};
protoOf(AbstractMutableCollection).p = function (elements) {
  this.q2();
  var modified = false;
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (this.f(element))
      modified = true;
  }
  return modified;
};
protoOf(AbstractMutableCollection).s2 = function () {
  this.q2();
  var iterator = this.g();
  while (iterator.h()) {
    iterator.i();
    iterator.r2();
  }
};
protoOf(AbstractMutableCollection).toJSON = function () {
  return this.toArray();
};
protoOf(AbstractMutableCollection).q2 = function () {
};
function IteratorImpl($outer) {
  this.v2_1 = $outer;
  this.t2_1 = 0;
  this.u2_1 = -1;
}
protoOf(IteratorImpl).h = function () {
  return this.t2_1 < this.v2_1.k();
};
protoOf(IteratorImpl).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.t2_1;
  this.t2_1 = _unary__edvuaz + 1 | 0;
  tmp.u2_1 = _unary__edvuaz;
  return this.v2_1.j(this.u2_1);
};
protoOf(IteratorImpl).r2 = function () {
  // Inline function 'kotlin.check' call
  if (!!(this.u2_1 === -1)) {
    var message = 'Call next() or previous() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.v2_1.x2(this.u2_1);
  this.t2_1 = this.u2_1;
  this.u2_1 = -1;
};
function ListIteratorImpl($outer, index) {
  this.b3_1 = $outer;
  IteratorImpl.call(this, $outer);
  Companion_instance_5.c3(index, this.b3_1.k());
  this.t2_1 = index;
}
protoOf(ListIteratorImpl).d3 = function () {
  return this.t2_1 > 0;
};
protoOf(ListIteratorImpl).e3 = function () {
  if (!this.d3())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  this.t2_1 = this.t2_1 - 1 | 0;
  tmp.u2_1 = this.t2_1;
  return this.b3_1.j(this.u2_1);
};
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.w2_1 = 0;
}
protoOf(AbstractMutableList).f = function (element) {
  this.q2();
  this.f3(this.k(), element);
  return true;
};
protoOf(AbstractMutableList).s2 = function () {
  this.q2();
  this.g3(0, this.k());
};
protoOf(AbstractMutableList).g = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).r = function (element) {
  return this.s(element) >= 0;
};
protoOf(AbstractMutableList).s = function (element) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (equals(item, element)) {
        tmp$ret$0 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$0 = -1;
  }
  return tmp$ret$0;
};
protoOf(AbstractMutableList).q = function (index) {
  return new ListIteratorImpl(this, index);
};
protoOf(AbstractMutableList).g3 = function (fromIndex, toIndex) {
  var iterator = this.q(fromIndex);
  // Inline function 'kotlin.repeat' call
  var times = toIndex - fromIndex | 0;
  var inductionVariable = 0;
  if (inductionVariable < times)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      iterator.i();
      iterator.r2();
    }
     while (inductionVariable < times);
};
protoOf(AbstractMutableList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_5.h3(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_5.i3(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.l3_1 = null;
  this.m3_1 = null;
}
protoOf(AbstractMutableMap).n3 = function () {
  return new HashMapValuesDefault(this);
};
protoOf(AbstractMutableMap).t1 = function () {
  var tmp0_elvis_lhs = this.m3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.n3();
    this.m3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).p3 = function (key) {
  this.q2();
  var iter = this.u1().g();
  while (iter.h()) {
    var entry = iter.i();
    var k = entry.o1();
    if (equals(key, k)) {
      var value = entry.p1();
      iter.r2();
      return value;
    }
  }
  return null;
};
protoOf(AbstractMutableMap).q2 = function () {
};
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_7.t3(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_7.u3(this);
};
function arrayOfUninitializedElements(capacity) {
  // Inline function 'kotlin.require' call
  if (!(capacity >= 0)) {
    var message = 'capacity must be non-negative.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(capacity);
}
function resetRange(_this__u8e3s4, fromIndex, toIndex) {
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(null, fromIndex, toIndex);
}
function copyOfUninitializedElements(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return copyOf_0(_this__u8e3s4, newSize);
}
function resetAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4[index] = null;
}
function Companion_2() {
  Companion_instance_2 = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = ArrayList_init_$Create$_0(0);
  this_0.o_1 = true;
  tmp.v3_1 = this_0;
}
var Companion_instance_2;
function Companion_getInstance_2() {
  if (Companion_instance_2 == null)
    new Companion_2();
  return Companion_instance_2;
}
function ArrayList_init_$Init$($this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$() {
  return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_0(initialCapacity, $this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  // Inline function 'kotlin.require' call
  if (!(initialCapacity >= 0)) {
    var message = 'Negative initial capacity: ' + initialCapacity;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function ArrayList_init_$Create$_0(initialCapacity) {
  return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_1(elements, $this) {
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp$ret$0 = copyToArray(elements);
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$_1(elements) {
  return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
}
function increaseLength($this, amount) {
  var previous = $this.k();
  // Inline function 'kotlin.js.asDynamic' call
  $this.n_1.length = $this.k() + amount | 0;
  return previous;
}
function rangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_5.w3(index, $this.k());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_5.c3(index, $this.k());
  return index;
}
function ArrayList(array) {
  Companion_getInstance_2();
  AbstractMutableList.call(this);
  this.n_1 = array;
  this.o_1 = false;
}
protoOf(ArrayList).x3 = function () {
  this.q2();
  this.o_1 = true;
  return this.k() > 0 ? this : Companion_getInstance_2().v3_1;
};
protoOf(ArrayList).k = function () {
  return this.n_1.length;
};
protoOf(ArrayList).j = function (index) {
  return this.n_1[rangeCheck(this, index)];
};
protoOf(ArrayList).k2 = function (index, element) {
  this.q2();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.n_1[index];
  this.n_1[index] = element;
  return this_0;
};
protoOf(ArrayList).f = function (element) {
  this.q2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.push(element);
  this.w2_1 = this.w2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).f3 = function (index, element) {
  this.q2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.splice(insertionRangeCheck(this, index), 0, element);
  this.w2_1 = this.w2_1 + 1 | 0;
};
protoOf(ArrayList).p = function (elements) {
  this.q2();
  if (elements.l())
    return false;
  var offset = increaseLength(this, elements.k());
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var index_0 = checkIndexOverflow(_unary__edvuaz);
    this.n_1[offset + index_0 | 0] = item;
  }
  this.w2_1 = this.w2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).x2 = function (index) {
  this.q2();
  rangeCheck(this, index);
  this.w2_1 = this.w2_1 + 1 | 0;
  var tmp;
  if (index === get_lastIndex_4(this)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.pop();
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.splice(index, 1)[0];
  }
  return tmp;
};
protoOf(ArrayList).p2 = function (element) {
  this.q2();
  var inductionVariable = 0;
  var last = this.n_1.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (equals(this.n_1[index], element)) {
        // Inline function 'kotlin.js.asDynamic' call
        this.n_1.splice(index, 1);
        this.w2_1 = this.w2_1 + 1 | 0;
        return true;
      }
    }
     while (inductionVariable <= last);
  return false;
};
protoOf(ArrayList).g3 = function (fromIndex, toIndex) {
  this.q2();
  this.w2_1 = this.w2_1 + 1 | 0;
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.splice(fromIndex, toIndex - fromIndex | 0);
};
protoOf(ArrayList).s2 = function () {
  this.q2();
  var tmp = this;
  // Inline function 'kotlin.emptyArray' call
  tmp.n_1 = [];
  this.w2_1 = this.w2_1 + 1 | 0;
};
protoOf(ArrayList).s = function (element) {
  return indexOf(this.n_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.n_1);
};
protoOf(ArrayList).y3 = function () {
  return [].slice.call(this.n_1);
};
protoOf(ArrayList).toArray = function () {
  return this.y3();
};
protoOf(ArrayList).q2 = function () {
  if (this.o_1)
    throw UnsupportedOperationException_init_$Create$();
};
var _stableSortingIsSupported;
function sortArrayWith(array, comparator) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArrayWith$lambda(comparator);
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex(array), comparator);
  }
}
function getStableSortingIsSupported() {
  var tmp0_safe_receiver = _stableSortingIsSupported;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  _stableSortingIsSupported = false;
  // Inline function 'kotlin.js.unsafeCast' call
  var array = [];
  var inductionVariable = 0;
  if (inductionVariable < 600)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      array.push(index);
    }
     while (inductionVariable < 600);
  var comparison = getStableSortingIsSupported$lambda;
  // Inline function 'kotlin.js.asDynamic' call
  array.sort(comparison);
  var inductionVariable_0 = 1;
  var last = array.length;
  if (inductionVariable_0 < last)
    do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var a = array[index_0 - 1 | 0];
      var b = array[index_0];
      if ((a & 3) === (b & 3) && a >= b)
        return false;
    }
     while (inductionVariable_0 < last);
  _stableSortingIsSupported = true;
  return true;
}
function mergeSort(array, start, endInclusive, comparator) {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = array.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var buffer = Array(size);
  var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
  if (!(result === array)) {
    var inductionVariable = start;
    if (inductionVariable <= endInclusive)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = result[i];
      }
       while (!(i === endInclusive));
  }
}
function mergeSort_0(array, buffer, start, end, comparator) {
  if (start === end) {
    return array;
  }
  var median = (start + end | 0) / 2 | 0;
  var left = mergeSort_0(array, buffer, start, median, comparator);
  var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
  var target = left === buffer ? array : buffer;
  var leftIndex = start;
  var rightIndex = median + 1 | 0;
  var inductionVariable = start;
  if (inductionVariable <= end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (leftIndex <= median && rightIndex <= end) {
        var leftValue = left[leftIndex];
        var rightValue = right[rightIndex];
        if (comparator.compare(leftValue, rightValue) <= 0) {
          target[i] = leftValue;
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = rightValue;
          rightIndex = rightIndex + 1 | 0;
        }
      } else if (leftIndex <= median) {
        target[i] = left[leftIndex];
        leftIndex = leftIndex + 1 | 0;
      } else {
        target[i] = right[rightIndex];
        rightIndex = rightIndex + 1 | 0;
      }
    }
     while (!(i === end));
  return target;
}
function sortArray(array) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArray$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex(array), naturalOrder());
  }
}
function sortArrayWith$lambda($comparator) {
  return function (a, b) {
    return $comparator.compare(a, b);
  };
}
function getStableSortingIsSupported$lambda(a, b) {
  return (a & 3) - (b & 3) | 0;
}
function sortArray$lambda(a, b) {
  return compareTo(a, b);
}
function HashMap_init_$Init$(internalMap, $this) {
  AbstractMutableMap.call($this);
  HashMap.call($this);
  $this.d4_1 = internalMap;
  return $this;
}
function HashMap_init_$Init$_0($this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashMap_init_$Create$() {
  return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
  return $this;
}
function HashMap_init_$Init$_2(initialCapacity, $this) {
  HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
protoOf(HashMap).q1 = function (key) {
  return this.d4_1.f4(key);
};
protoOf(HashMap).r1 = function (value) {
  return this.d4_1.r1(value);
};
protoOf(HashMap).n3 = function () {
  return new HashMapValues(this.d4_1);
};
protoOf(HashMap).u1 = function () {
  var tmp0_elvis_lhs = this.e4_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.d4_1);
    this.e4_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).s1 = function (key) {
  return this.d4_1.s1(key);
};
protoOf(HashMap).o3 = function (key, value) {
  return this.d4_1.o3(key, value);
};
protoOf(HashMap).p3 = function (key) {
  return this.d4_1.p3(key);
};
protoOf(HashMap).k = function () {
  return this.d4_1.k();
};
function HashMap() {
  this.e4_1 = null;
}
function HashMapValues(backing) {
  AbstractMutableCollection.call(this);
  this.g4_1 = backing;
}
protoOf(HashMapValues).k = function () {
  return this.g4_1.k();
};
protoOf(HashMapValues).l = function () {
  return this.g4_1.k() === 0;
};
protoOf(HashMapValues).h4 = function (element) {
  return this.g4_1.r1(element);
};
protoOf(HashMapValues).r = function (element) {
  if (!true)
    return false;
  return this.h4(element);
};
protoOf(HashMapValues).i4 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).f = function (element) {
  return this.i4(element);
};
protoOf(HashMapValues).j4 = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapValues).p = function (elements) {
  return this.j4(elements);
};
protoOf(HashMapValues).g = function () {
  return this.g4_1.k4();
};
protoOf(HashMapValues).l4 = function (element) {
  return this.g4_1.m4(element);
};
protoOf(HashMapValues).p2 = function (element) {
  if (!true)
    return false;
  return this.l4(element);
};
protoOf(HashMapValues).q2 = function () {
  return this.g4_1.n4();
};
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).g = function () {
  return this.p4_1.q4();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.p4_1 = backing;
}
protoOf(HashMapEntrySetBase).k = function () {
  return this.p4_1.k();
};
protoOf(HashMapEntrySetBase).l = function () {
  return this.p4_1.k() === 0;
};
protoOf(HashMapEntrySetBase).r4 = function (element) {
  return this.p4_1.u4(element);
};
protoOf(HashMapEntrySetBase).r = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.r4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).s2 = function () {
  return this.p4_1.s2();
};
protoOf(HashMapEntrySetBase).s4 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).f = function (element) {
  return this.s4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).p = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).t4 = function (element) {
  return this.p4_1.v4(element);
};
protoOf(HashMapEntrySetBase).p2 = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.t4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).n1 = function (elements) {
  return this.p4_1.w4(elements);
};
protoOf(HashMapEntrySetBase).q2 = function () {
  return this.p4_1.n4();
};
function HashMapValuesDefault$iterator$1($entryIterator) {
  this.x4_1 = $entryIterator;
}
protoOf(HashMapValuesDefault$iterator$1).h = function () {
  return this.x4_1.h();
};
protoOf(HashMapValuesDefault$iterator$1).i = function () {
  return this.x4_1.i().p1();
};
protoOf(HashMapValuesDefault$iterator$1).r2 = function () {
  return this.x4_1.r2();
};
function HashMapValuesDefault(backingMap) {
  AbstractMutableCollection.call(this);
  this.y4_1 = backingMap;
}
protoOf(HashMapValuesDefault).i4 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
};
protoOf(HashMapValuesDefault).f = function (element) {
  return this.i4(element);
};
protoOf(HashMapValuesDefault).h4 = function (element) {
  return this.y4_1.r1(element);
};
protoOf(HashMapValuesDefault).r = function (element) {
  if (!true)
    return false;
  return this.h4(element);
};
protoOf(HashMapValuesDefault).g = function () {
  var entryIterator = this.y4_1.u1().g();
  return new HashMapValuesDefault$iterator$1(entryIterator);
};
protoOf(HashMapValuesDefault).k = function () {
  return this.y4_1.k();
};
protoOf(HashMapValuesDefault).q2 = function () {
  return this.y4_1.q2();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.z4_1 = map;
  return $this;
}
function HashSet_init_$Init$_0($this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashSet_init_$Create$() {
  return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
}
function HashSet_init_$Init$_1(elements, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.k()), $this);
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    $this.z4_1.o3(element, true);
  }
  return $this;
}
function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
  return $this;
}
function HashSet_init_$Init$_3(initialCapacity, $this) {
  HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
  return $this;
}
function HashSet_init_$Create$_0(initialCapacity) {
  return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
}
protoOf(HashSet).f = function (element) {
  return this.z4_1.o3(element, true) == null;
};
protoOf(HashSet).s2 = function () {
  this.z4_1.s2();
};
protoOf(HashSet).r = function (element) {
  return this.z4_1.f4(element);
};
protoOf(HashSet).l = function () {
  return this.z4_1.k() === 0;
};
protoOf(HashSet).g = function () {
  return this.z4_1.a5();
};
protoOf(HashSet).p2 = function (element) {
  return !(this.z4_1.p3(element) == null);
};
protoOf(HashSet).k = function () {
  return this.z4_1.k();
};
function HashSet() {
}
function computeHashSize($this, capacity) {
  return takeHighestOneBit(imul_0(coerceAtLeast(capacity, 1), 3));
}
function computeShift($this, hashSize) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return clz32(hashSize) + 1 | 0;
}
function checkForComodification($this) {
  if (!($this.l5_1.i5_1 === $this.n5_1))
    throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
}
function InternalHashMap_init_$Init$($this) {
  InternalHashMap_init_$Init$_0(8, $this);
  return $this;
}
function InternalHashMap_init_$Create$() {
  return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
  InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
  return $this;
}
function InternalHashMap_init_$Create$_0(initialCapacity) {
  return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  InternalHashMap_init_$Init$_0(initialCapacity, $this);
  // Inline function 'kotlin.require' call
  if (!(loadFactor > 0)) {
    var message = 'Non-positive load factor: ' + loadFactor;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function InternalHashMap_init_$Create$_1(initialCapacity, loadFactor) {
  return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
}
function _get_capacity__a9k9f3($this) {
  return $this.b5_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.e5_1.length;
}
function registerModification($this) {
  $this.i5_1 = $this.i5_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.g5_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.g5_1 | 0;
  var gaps = $this.g5_1 - $this.k() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_5.o5(_get_capacity__a9k9f3($this), minCapacity);
    $this.b5_1 = copyOfUninitializedElements($this.b5_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.c5_1;
    tmp.c5_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.d5_1 = copyOf($this.d5_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_3, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.c5_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.c5_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode_0(key), -1640531527) >>> $this.h5_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.c5_1;
  while (i < $this.g5_1) {
    var hash = $this.d5_1[i];
    if (hash >= 0) {
      $this.b5_1[j] = $this.b5_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.d5_1[j] = hash;
        $this.e5_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.b5_1, j, $this.g5_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.g5_1);
  }
  $this.g5_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.g5_1 > $this.j5_1) {
    compact($this, false);
  }
  $this.e5_1 = new Int32Array(newHashSize);
  $this.h5_1 = computeShift(Companion_instance_3, newHashSize);
  var i = 0;
  while (i < $this.g5_1) {
    var _unary__edvuaz = i;
    i = _unary__edvuaz + 1 | 0;
    if (!putRehash($this, _unary__edvuaz)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.b5_1[i]);
  var probesLeft = $this.f5_1;
  while (true) {
    var index = $this.e5_1[hash_0];
    if (index === 0) {
      $this.e5_1[hash_0] = i + 1 | 0;
      $this.d5_1[i] = hash_0;
      return true;
    }
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return false;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findKey($this, key) {
  var hash_0 = hash($this, key);
  var probesLeft = $this.f5_1;
  while (true) {
    var index = $this.e5_1[hash_0];
    if (index === 0)
      return -1;
    if (equals($this.b5_1[index - 1 | 0], key))
      return index - 1 | 0;
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return -1;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findValue($this, value) {
  var i = $this.g5_1;
  $l$loop: while (true) {
    i = i - 1 | 0;
    if (!(i >= 0)) {
      break $l$loop;
    }
    if ($this.d5_1[i] >= 0 && equals(ensureNotNull($this.c5_1)[i], value))
      return i;
  }
  return -1;
}
function addKey($this, key) {
  $this.n4();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost(imul_0($this.f5_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.e5_1[hash_0];
      if (index === 0) {
        if ($this.g5_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var _unary__edvuaz = $this.g5_1;
        $this.g5_1 = _unary__edvuaz + 1 | 0;
        var putIndex = _unary__edvuaz;
        $this.b5_1[putIndex] = key;
        $this.d5_1[putIndex] = hash_0;
        $this.e5_1[hash_0] = putIndex + 1 | 0;
        $this.j5_1 = $this.j5_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.f5_1)
          $this.f5_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.b5_1[index - 1 | 0], key)) {
        return -index | 0;
      }
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > tentativeMaxProbeDistance) {
        rehash($this, imul_0(_get_hashSize__tftcho($this), 2));
        continue retry;
      }
      var _unary__edvuaz_0 = hash_0;
      hash_0 = _unary__edvuaz_0 - 1 | 0;
      if (_unary__edvuaz_0 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
}
function removeEntryAt($this, index) {
  resetAt($this.b5_1, index);
  var tmp0_safe_receiver = $this.c5_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetAt(tmp0_safe_receiver, index);
  }
  removeHashAt($this, $this.d5_1[index]);
  $this.d5_1[index] = -1;
  $this.j5_1 = $this.j5_1 - 1 | 0;
  registerModification($this);
}
function removeHashAt($this, removedHash) {
  var hash_0 = removedHash;
  var hole = removedHash;
  var probeDistance = 0;
  while (true) {
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    var index = $this.e5_1[hash_0];
    probeDistance = probeDistance + 1 | 0;
    if (probeDistance > $this.f5_1) {
      $this.e5_1[hole] = 0;
      return Unit_instance;
    }
    if (index === 0) {
      $this.e5_1[hole] = 0;
      return Unit_instance;
    }
    var otherHash = hash($this, $this.b5_1[index - 1 | 0]);
    if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
      $this.e5_1[hole] = index;
      $this.d5_1[index - 1 | 0] = hole;
      hole = hash_0;
      probeDistance = 0;
    }
  }
}
function contentEquals_0($this, other) {
  return $this.j5_1 === other.k() && $this.w4(other.u1());
}
function Companion_3() {
  this.p5_1 = -1640531527;
  this.q5_1 = 8;
  this.r5_1 = 2;
  this.s5_1 = -1;
}
var Companion_instance_3;
function Companion_getInstance_3() {
  return Companion_instance_3;
}
function Itr(map) {
  this.t5_1 = map;
  this.u5_1 = 0;
  this.v5_1 = -1;
  this.w5_1 = this.t5_1.i5_1;
  this.x5();
}
protoOf(Itr).x5 = function () {
  while (this.u5_1 < this.t5_1.g5_1 && this.t5_1.d5_1[this.u5_1] < 0) {
    this.u5_1 = this.u5_1 + 1 | 0;
  }
};
protoOf(Itr).h = function () {
  return this.u5_1 < this.t5_1.g5_1;
};
protoOf(Itr).r2 = function () {
  this.y5();
  // Inline function 'kotlin.check' call
  if (!!(this.v5_1 === -1)) {
    var message = 'Call next() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.t5_1.n4();
  removeEntryAt(this.t5_1, this.v5_1);
  this.v5_1 = -1;
  this.w5_1 = this.t5_1.i5_1;
};
protoOf(Itr).y5 = function () {
  if (!(this.t5_1.i5_1 === this.w5_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).i = function () {
  this.y5();
  if (this.u5_1 >= this.t5_1.g5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.u5_1;
  this.u5_1 = _unary__edvuaz + 1 | 0;
  tmp.v5_1 = _unary__edvuaz;
  var result = this.t5_1.b5_1[this.v5_1];
  this.x5();
  return result;
};
function ValuesItr(map) {
  Itr.call(this, map);
}
protoOf(ValuesItr).i = function () {
  this.y5();
  if (this.u5_1 >= this.t5_1.g5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.u5_1;
  this.u5_1 = _unary__edvuaz + 1 | 0;
  tmp.v5_1 = _unary__edvuaz;
  var result = ensureNotNull(this.t5_1.c5_1)[this.v5_1];
  this.x5();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).i = function () {
  this.y5();
  if (this.u5_1 >= this.t5_1.g5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.u5_1;
  this.u5_1 = _unary__edvuaz + 1 | 0;
  tmp.v5_1 = _unary__edvuaz;
  var result = new EntryRef(this.t5_1, this.v5_1);
  this.x5();
  return result;
};
protoOf(EntriesItr).l6 = function () {
  if (this.u5_1 >= this.t5_1.g5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.u5_1;
  this.u5_1 = _unary__edvuaz + 1 | 0;
  tmp.v5_1 = _unary__edvuaz;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.t5_1.b5_1[this.v5_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.t5_1.c5_1)[this.v5_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.x5();
  return result;
};
protoOf(EntriesItr).m6 = function (sb) {
  if (this.u5_1 >= this.t5_1.g5_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.u5_1;
  this.u5_1 = _unary__edvuaz + 1 | 0;
  tmp.v5_1 = _unary__edvuaz;
  var key = this.t5_1.b5_1[this.v5_1];
  if (equals(key, this.t5_1))
    sb.o6('(this Map)');
  else
    sb.n6(key);
  sb.p6(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.t5_1.c5_1)[this.v5_1];
  if (equals(value, this.t5_1))
    sb.o6('(this Map)');
  else
    sb.n6(value);
  this.x5();
};
function EntryRef(map, index) {
  this.l5_1 = map;
  this.m5_1 = index;
  this.n5_1 = this.l5_1.i5_1;
}
protoOf(EntryRef).o1 = function () {
  checkForComodification(this);
  return this.l5_1.b5_1[this.m5_1];
};
protoOf(EntryRef).p1 = function () {
  checkForComodification(this);
  return ensureNotNull(this.l5_1.c5_1)[this.m5_1];
};
protoOf(EntryRef).equals = function (other) {
  var tmp;
  var tmp_0;
  if (!(other == null) ? isInterface(other, Entry) : false) {
    tmp_0 = equals(other.o1(), this.o1());
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = equals(other.p1(), this.p1());
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EntryRef).hashCode = function () {
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.o1();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = this.p1();
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
};
protoOf(EntryRef).toString = function () {
  return toString_0(this.o1()) + '=' + toString_0(this.p1());
};
function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
  this.b5_1 = keysArray;
  this.c5_1 = valuesArray;
  this.d5_1 = presenceArray;
  this.e5_1 = hashArray;
  this.f5_1 = maxProbeDistance;
  this.g5_1 = length;
  this.h5_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
  this.i5_1 = 0;
  this.j5_1 = 0;
  this.k5_1 = false;
}
protoOf(InternalHashMap).k = function () {
  return this.j5_1;
};
protoOf(InternalHashMap).r1 = function (value) {
  return findValue(this, value) >= 0;
};
protoOf(InternalHashMap).s1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.c5_1)[index];
};
protoOf(InternalHashMap).f4 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).o3 = function (key, value) {
  var index = addKey(this, key);
  var valuesArray = allocateValuesArray(this);
  if (index < 0) {
    var oldValue = valuesArray[(-index | 0) - 1 | 0];
    valuesArray[(-index | 0) - 1 | 0] = value;
    return oldValue;
  } else {
    valuesArray[index] = value;
    return null;
  }
};
protoOf(InternalHashMap).p3 = function (key) {
  this.n4();
  var index = findKey(this, key);
  if (index < 0)
    return null;
  var oldValue = ensureNotNull(this.c5_1)[index];
  removeEntryAt(this, index);
  return oldValue;
};
protoOf(InternalHashMap).s2 = function () {
  this.n4();
  var inductionVariable = 0;
  var last = this.g5_1 - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var hash = this.d5_1[i];
      if (hash >= 0) {
        this.e5_1[hash] = 0;
        this.d5_1[i] = -1;
      }
    }
     while (!(i === last));
  resetRange(this.b5_1, 0, this.g5_1);
  var tmp0_safe_receiver = this.c5_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetRange(tmp0_safe_receiver, 0, this.g5_1);
  }
  this.j5_1 = 0;
  this.g5_1 = 0;
  registerModification(this);
};
protoOf(InternalHashMap).equals = function (other) {
  var tmp;
  if (other === this) {
    tmp = true;
  } else {
    var tmp_0;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp_0 = contentEquals_0(this, other);
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  }
  return tmp;
};
protoOf(InternalHashMap).hashCode = function () {
  var result = 0;
  var it = this.q4();
  while (it.h()) {
    result = result + it.l6() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.j5_1, 3) | 0);
  sb.o6('{');
  var i = 0;
  var it = this.q4();
  while (it.h()) {
    if (i > 0) {
      sb.o6(', ');
    }
    it.m6(sb);
    i = i + 1 | 0;
  }
  sb.o6('}');
  return sb.toString();
};
protoOf(InternalHashMap).n4 = function () {
  if (this.k5_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).u4 = function (entry) {
  var index = findKey(this, entry.o1());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.c5_1)[index], entry.p1());
};
protoOf(InternalHashMap).q6 = function (entry) {
  return this.u4(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).v4 = function (entry) {
  this.n4();
  var index = findKey(this, entry.o1());
  if (index < 0)
    return false;
  if (!equals(ensureNotNull(this.c5_1)[index], entry.p1()))
    return false;
  removeEntryAt(this, index);
  return true;
};
protoOf(InternalHashMap).m4 = function (value) {
  this.n4();
  var index = findValue(this, value);
  if (index < 0)
    return false;
  removeEntryAt(this, index);
  return true;
};
protoOf(InternalHashMap).a5 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).k4 = function () {
  return new ValuesItr(this);
};
protoOf(InternalHashMap).q4 = function () {
  return new EntriesItr(this);
};
function InternalMap() {
}
function LinkedHashMap_init_$Init$($this) {
  HashMap_init_$Init$_0($this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$() {
  return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
  HashMap_init_$Init$_2(initialCapacity, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_0(initialCapacity) {
  return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
}
protoOf(LinkedHashMap).q2 = function () {
  return this.d4_1.n4();
};
function LinkedHashMap() {
}
function LinkedHashSet_init_$Init$($this) {
  HashSet_init_$Init$_0($this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$() {
  return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_0(elements, $this) {
  HashSet_init_$Init$_1(elements, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$_0(elements) {
  return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
  LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function LinkedHashSet_init_$Create$_1(initialCapacity) {
  return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
}
protoOf(LinkedHashSet).q2 = function () {
  return this.z4_1.n4();
};
function LinkedHashSet() {
}
function RandomAccess() {
}
function iterator(_this__u8e3s4) {
  var r = _this__u8e3s4;
  var tmp;
  if (_this__u8e3s4['iterator'] != null) {
    tmp = _this__u8e3s4['iterator']();
  } else if (isArrayish(r)) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = arrayIterator(r);
  } else {
    tmp = ((!(r == null) ? isInterface(r, Iterable) : false) ? r : THROW_CCE()).g();
  }
  return tmp;
}
function UnsupportedOperationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$() {
  var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$);
  return tmp;
}
function UnsupportedOperationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$_0(message) {
  var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
  return tmp;
}
function UnsupportedOperationException() {
  captureStack(this, UnsupportedOperationException);
}
function IllegalArgumentException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$() {
  var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$);
  return tmp;
}
function IllegalArgumentException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$_0(message) {
  var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$_0);
  return tmp;
}
function IllegalArgumentException() {
  captureStack(this, IllegalArgumentException);
}
function RuntimeException_init_$Init$($this) {
  Exception_init_$Init$($this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$() {
  var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$);
  return tmp;
}
function RuntimeException_init_$Init$_0(message, $this) {
  Exception_init_$Init$_0(message, $this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$_0(message) {
  var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$_0);
  return tmp;
}
function RuntimeException() {
  captureStack(this, RuntimeException);
}
function Exception_init_$Init$($this) {
  extendThrowable($this);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$() {
  var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$);
  return tmp;
}
function Exception_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$_0(message) {
  var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$_0);
  return tmp;
}
function Exception() {
  captureStack(this, Exception);
}
function NoSuchElementException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$() {
  var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$);
  return tmp;
}
function NoSuchElementException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$_0(message) {
  var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$_0);
  return tmp;
}
function NoSuchElementException() {
  captureStack(this, NoSuchElementException);
}
function IndexOutOfBoundsException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$() {
  var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
  return tmp;
}
function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$_0(message) {
  var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
  return tmp;
}
function IndexOutOfBoundsException() {
  captureStack(this, IndexOutOfBoundsException);
}
function IllegalStateException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$() {
  var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$);
  return tmp;
}
function IllegalStateException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$_0(message) {
  var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$_0);
  return tmp;
}
function IllegalStateException() {
  captureStack(this, IllegalStateException);
}
function ConcurrentModificationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$() {
  var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$);
  return tmp;
}
function ConcurrentModificationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$_0(message) {
  var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
  return tmp;
}
function ConcurrentModificationException() {
  captureStack(this, ConcurrentModificationException);
}
function ArithmeticException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$() {
  var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$);
  return tmp;
}
function ArithmeticException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$_0(message) {
  var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$_0);
  return tmp;
}
function ArithmeticException() {
  captureStack(this, ArithmeticException);
}
function NumberFormatException_init_$Init$($this) {
  IllegalArgumentException_init_$Init$($this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$() {
  var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$);
  return tmp;
}
function NumberFormatException_init_$Init$_0(message, $this) {
  IllegalArgumentException_init_$Init$_0(message, $this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$_0(message) {
  var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$_0);
  return tmp;
}
function NumberFormatException() {
  captureStack(this, NumberFormatException);
}
function NoWhenBranchMatchedException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoWhenBranchMatchedException.call($this);
  return $this;
}
function NoWhenBranchMatchedException_init_$Create$() {
  var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
  captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
  return tmp;
}
function NoWhenBranchMatchedException() {
  captureStack(this, NoWhenBranchMatchedException);
}
function NullPointerException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NullPointerException.call($this);
  return $this;
}
function NullPointerException_init_$Create$() {
  var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
  captureStack(tmp, NullPointerException_init_$Create$);
  return tmp;
}
function NullPointerException() {
  captureStack(this, NullPointerException);
}
function ClassCastException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ClassCastException.call($this);
  return $this;
}
function ClassCastException_init_$Create$() {
  var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
  captureStack(tmp, ClassCastException_init_$Create$);
  return tmp;
}
function ClassCastException() {
  captureStack(this, ClassCastException);
}
function fillFrom(src, dst) {
  var srcLen = src.length;
  var dstLen = dst.length;
  var index = 0;
  // Inline function 'kotlin.js.unsafeCast' call
  var arr = dst;
  while (index < srcLen && index < dstLen) {
    var tmp = index;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    arr[tmp] = src[_unary__edvuaz];
  }
  return dst;
}
function arrayCopyResize(source, newSize, defaultValue) {
  // Inline function 'kotlin.js.unsafeCast' call
  var result = source.slice(0, newSize);
  // Inline function 'kotlin.copyArrayType' call
  if (source.$type$ !== undefined) {
    result.$type$ = source.$type$;
  }
  var index = source.length;
  if (newSize > index) {
    // Inline function 'kotlin.js.asDynamic' call
    result.length = newSize;
    while (index < newSize) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = defaultValue;
    }
  }
  return result;
}
function lazy(initializer) {
  return new UnsafeLazyImpl(initializer);
}
function abs_0(n) {
  return n < 0 ? -n | 0 : n;
}
function roundToInt(_this__u8e3s4) {
  var tmp;
  if (isNaN_0(_this__u8e3s4)) {
    throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
  } else if (_this__u8e3s4 > 2147483647) {
    tmp = 2147483647;
  } else if (_this__u8e3s4 < -2147483648) {
    tmp = -2147483648;
  } else {
    tmp = numberToInt(Math.round(_this__u8e3s4));
  }
  return tmp;
}
function get_INV_2_26() {
  _init_properties_PlatformRandom_kt__6kjv62();
  return INV_2_26;
}
var INV_2_26;
function get_INV_2_53() {
  _init_properties_PlatformRandom_kt__6kjv62();
  return INV_2_53;
}
var INV_2_53;
function doubleFromParts(hi26, low27) {
  _init_properties_PlatformRandom_kt__6kjv62();
  return hi26 * get_INV_2_26() + low27 * get_INV_2_53();
}
function defaultPlatformRandom() {
  _init_properties_PlatformRandom_kt__6kjv62();
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
  return Random_0(tmp$ret$0);
}
var properties_initialized_PlatformRandom_kt_uibhw8;
function _init_properties_PlatformRandom_kt__6kjv62() {
  if (!properties_initialized_PlatformRandom_kt_uibhw8) {
    properties_initialized_PlatformRandom_kt_uibhw8 = true;
    // Inline function 'kotlin.math.pow' call
    INV_2_26 = Math.pow(2.0, -26);
    // Inline function 'kotlin.math.pow' call
    INV_2_53 = Math.pow(2.0, -53);
  }
}
function PrimitiveKClassImpl(jClass, simpleName, isInstanceFunction) {
  KClassImpl.call(this);
  this.a7_1 = jClass;
  this.b7_1 = simpleName;
  this.c7_1 = isInstanceFunction;
}
protoOf(PrimitiveKClassImpl).d7 = function () {
  return this.a7_1;
};
protoOf(PrimitiveKClassImpl).e7 = function () {
  return this.b7_1;
};
function KClassImpl() {
}
protoOf(KClassImpl).equals = function (other) {
  var tmp;
  if (other instanceof NothingKClassImpl) {
    tmp = false;
  } else {
    if (other instanceof KClassImpl) {
      tmp = (equals(this.d7(), other.d7()) && this.e7() == other.e7());
    } else {
      tmp = false;
    }
  }
  return tmp;
};
protoOf(KClassImpl).hashCode = function () {
  var tmp0_safe_receiver = this.e7();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
};
protoOf(KClassImpl).toString = function () {
  return 'class ' + this.e7();
};
function NothingKClassImpl() {
}
function KProperty1() {
}
function CharacterCodingException_init_$Init$($this) {
  CharacterCodingException.call($this, null);
  return $this;
}
function CharacterCodingException_init_$Create$() {
  var tmp = CharacterCodingException_init_$Init$(objectCreate(protoOf(CharacterCodingException)));
  captureStack(tmp, CharacterCodingException_init_$Create$);
  return tmp;
}
function CharacterCodingException(message) {
  Exception_init_$Init$_0(message, this);
  captureStack(this, CharacterCodingException);
}
function StringBuilder_init_$Init$(capacity, $this) {
  StringBuilder_init_$Init$_1($this);
  return $this;
}
function StringBuilder_init_$Create$(capacity) {
  return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
}
function StringBuilder_init_$Init$_0(content, $this) {
  StringBuilder.call($this, toString_1(content));
  return $this;
}
function StringBuilder_init_$Create$_0(content) {
  return StringBuilder_init_$Init$_0(content, objectCreate(protoOf(StringBuilder)));
}
function StringBuilder_init_$Init$_1($this) {
  StringBuilder.call($this, '');
  return $this;
}
function StringBuilder_init_$Create$_1() {
  return StringBuilder_init_$Init$_1(objectCreate(protoOf(StringBuilder)));
}
function StringBuilder(content) {
  this.z_1 = content;
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.z_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.z_1;
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).c = function (startIndex, endIndex) {
  return substring(this.z_1, startIndex, endIndex);
};
protoOf(StringBuilder).p6 = function (value) {
  this.z_1 = this.z_1 + toString(value);
  return this;
};
protoOf(StringBuilder).e = function (value) {
  this.z_1 = this.z_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).a1 = function () {
  var reversed = '';
  var index = this.z_1.length - 1 | 0;
  while (index >= 0) {
    var tmp = this.z_1;
    var _unary__edvuaz = index;
    index = _unary__edvuaz - 1 | 0;
    var low = charCodeAt(tmp, _unary__edvuaz);
    if (isLowSurrogate(low) && index >= 0) {
      var tmp_0 = this.z_1;
      var _unary__edvuaz_0 = index;
      index = _unary__edvuaz_0 - 1 | 0;
      var high = charCodeAt(tmp_0, _unary__edvuaz_0);
      if (isHighSurrogate(high)) {
        reversed = reversed + new Char(high) + toString(low);
      } else {
        reversed = reversed + new Char(low) + toString(high);
      }
    } else {
      reversed = reversed + toString(low);
    }
  }
  this.z_1 = reversed;
  return this;
};
protoOf(StringBuilder).n6 = function (value) {
  this.z_1 = this.z_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).o6 = function (value) {
  var tmp = this;
  var tmp_0 = this.z_1;
  tmp.z_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.z_1;
};
function uppercaseChar(_this__u8e3s4) {
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  var uppercase = toString(_this__u8e3s4).toUpperCase();
  return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
}
function isLowSurrogate(_this__u8e3s4) {
  return _Char___init__impl__6a9atx(56320) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(57343) : false;
}
function isHighSurrogate(_this__u8e3s4) {
  return _Char___init__impl__6a9atx(55296) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(56319) : false;
}
function isWhitespace(_this__u8e3s4) {
  return isWhitespaceImpl(_this__u8e3s4);
}
function isLetterOrDigit(_this__u8e3s4) {
  if ((_Char___init__impl__6a9atx(97) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(122) : false) || (_Char___init__impl__6a9atx(65) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(90) : false) || (_Char___init__impl__6a9atx(48) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(57) : false)) {
    return true;
  }
  if (Char__compareTo_impl_ypi4mb(_this__u8e3s4, _Char___init__impl__6a9atx(128)) < 0) {
    return false;
  }
  return isDigitImpl(_this__u8e3s4) || isLetterImpl(_this__u8e3s4);
}
function checkRadix(radix) {
  if (!(2 <= radix ? radix <= 36 : false)) {
    throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
  }
  return radix;
}
function toInt(_this__u8e3s4, radix) {
  var tmp0_elvis_lhs = toIntOrNull_0(_this__u8e3s4, radix);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    numberFormatError(_this__u8e3s4);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function digitOf(char, radix) {
  // Inline function 'kotlin.let' call
  var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
  return it >= radix ? -1 : it;
}
function Companion_4() {
  Companion_instance_4 = this;
  this.f7_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
  this.g7_1 = new RegExp('[\\\\$]', 'g');
  this.h7_1 = new RegExp('\\$', 'g');
}
protoOf(Companion_4).i7 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.f7_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '\\$&');
};
protoOf(Companion_4).j7 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.h7_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '$$$$');
};
var Companion_instance_4;
function Companion_getInstance_4() {
  if (Companion_instance_4 == null)
    new Companion_4();
  return Companion_instance_4;
}
var STRING_CASE_INSENSITIVE_ORDER;
function substring(_this__u8e3s4, startIndex, endIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex, endIndex);
}
function substring_0(_this__u8e3s4, startIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex);
}
function compareTo_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  _init_properties_stringJs_kt__bg7zye();
  if (ignoreCase) {
    var n1 = _this__u8e3s4.length;
    var n2 = other.length;
    // Inline function 'kotlin.comparisons.minOf' call
    var min = Math.min(n1, n2);
    if (min === 0)
      return n1 - n2 | 0;
    var inductionVariable = 0;
    if (inductionVariable < min)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var thisChar = charCodeAt(_this__u8e3s4, index);
        var otherChar = charCodeAt(other, index);
        if (!(thisChar === otherChar)) {
          thisChar = uppercaseChar(thisChar);
          otherChar = uppercaseChar(otherChar);
          if (!(thisChar === otherChar)) {
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_0 = thisChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$2 = toString(this_0).toLowerCase();
            thisChar = charCodeAt(tmp$ret$2, 0);
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_1 = otherChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$6 = toString(this_1).toLowerCase();
            otherChar = charCodeAt(tmp$ret$6, 0);
            if (!(thisChar === otherChar)) {
              return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
            }
          }
        }
      }
       while (inductionVariable < min);
    return n1 - n2 | 0;
  } else {
    return compareTo(_this__u8e3s4, other);
  }
}
function encodeToByteArray(_this__u8e3s4) {
  _init_properties_stringJs_kt__bg7zye();
  return encodeUtf8(_this__u8e3s4, 0, _this__u8e3s4.length, false);
}
function sam$kotlin_Comparator$0(function_0) {
  this.k7_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).l7 = function (a, b) {
  return this.k7_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.l7(a, b);
};
protoOf(sam$kotlin_Comparator$0).f2 = function () {
  return this.k7_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.f2(), other.f2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0).hashCode = function () {
  return hashCode_0(this.f2());
};
function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
  _init_properties_stringJs_kt__bg7zye();
  return compareTo_0(a, b, true);
}
var properties_initialized_stringJs_kt_nta8o4;
function _init_properties_stringJs_kt__bg7zye() {
  if (!properties_initialized_stringJs_kt_nta8o4) {
    properties_initialized_stringJs_kt_nta8o4 = true;
    var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
    STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
  }
}
function replace(_this__u8e3s4, oldValue, newValue, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp2 = new RegExp(Companion_getInstance_4().i7(oldValue), ignoreCase ? 'gui' : 'gu');
  // Inline function 'kotlin.text.nativeReplace' call
  var replacement = Companion_getInstance_4().j7(newValue);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.replace(tmp2, replacement);
}
function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
}
function get_REPLACEMENT_BYTE_SEQUENCE() {
  _init_properties_utf8Encoding_kt__9thjs4();
  return REPLACEMENT_BYTE_SEQUENCE;
}
var REPLACEMENT_BYTE_SEQUENCE;
function encodeUtf8(string, startIndex, endIndex, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(startIndex >= 0 && endIndex <= string.length && startIndex <= endIndex)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var bytes = new Int8Array(imul_0(endIndex - startIndex | 0, 3));
  var byteIndex = 0;
  var charIndex = startIndex;
  while (charIndex < endIndex) {
    var _unary__edvuaz = charIndex;
    charIndex = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(string, _unary__edvuaz);
    var code = Char__toInt_impl_vasixd(this_0);
    if (code < 128) {
      var _unary__edvuaz_0 = byteIndex;
      byteIndex = _unary__edvuaz_0 + 1 | 0;
      bytes[_unary__edvuaz_0] = toByte(code);
    } else if (code < 2048) {
      var _unary__edvuaz_1 = byteIndex;
      byteIndex = _unary__edvuaz_1 + 1 | 0;
      bytes[_unary__edvuaz_1] = toByte(code >> 6 | 192);
      var _unary__edvuaz_2 = byteIndex;
      byteIndex = _unary__edvuaz_2 + 1 | 0;
      bytes[_unary__edvuaz_2] = toByte(code & 63 | 128);
    } else if (code < 55296 || code >= 57344) {
      var _unary__edvuaz_3 = byteIndex;
      byteIndex = _unary__edvuaz_3 + 1 | 0;
      bytes[_unary__edvuaz_3] = toByte(code >> 12 | 224);
      var _unary__edvuaz_4 = byteIndex;
      byteIndex = _unary__edvuaz_4 + 1 | 0;
      bytes[_unary__edvuaz_4] = toByte(code >> 6 & 63 | 128);
      var _unary__edvuaz_5 = byteIndex;
      byteIndex = _unary__edvuaz_5 + 1 | 0;
      bytes[_unary__edvuaz_5] = toByte(code & 63 | 128);
    } else {
      var codePoint = codePointFromSurrogate(string, code, charIndex, endIndex, throwOnMalformed);
      if (codePoint <= 0) {
        var _unary__edvuaz_6 = byteIndex;
        byteIndex = _unary__edvuaz_6 + 1 | 0;
        bytes[_unary__edvuaz_6] = get_REPLACEMENT_BYTE_SEQUENCE()[0];
        var _unary__edvuaz_7 = byteIndex;
        byteIndex = _unary__edvuaz_7 + 1 | 0;
        bytes[_unary__edvuaz_7] = get_REPLACEMENT_BYTE_SEQUENCE()[1];
        var _unary__edvuaz_8 = byteIndex;
        byteIndex = _unary__edvuaz_8 + 1 | 0;
        bytes[_unary__edvuaz_8] = get_REPLACEMENT_BYTE_SEQUENCE()[2];
      } else {
        var _unary__edvuaz_9 = byteIndex;
        byteIndex = _unary__edvuaz_9 + 1 | 0;
        bytes[_unary__edvuaz_9] = toByte(codePoint >> 18 | 240);
        var _unary__edvuaz_10 = byteIndex;
        byteIndex = _unary__edvuaz_10 + 1 | 0;
        bytes[_unary__edvuaz_10] = toByte(codePoint >> 12 & 63 | 128);
        var _unary__edvuaz_11 = byteIndex;
        byteIndex = _unary__edvuaz_11 + 1 | 0;
        bytes[_unary__edvuaz_11] = toByte(codePoint >> 6 & 63 | 128);
        var _unary__edvuaz_12 = byteIndex;
        byteIndex = _unary__edvuaz_12 + 1 | 0;
        bytes[_unary__edvuaz_12] = toByte(codePoint & 63 | 128);
        charIndex = charIndex + 1 | 0;
      }
    }
  }
  return bytes.length === byteIndex ? bytes : copyOf_2(bytes, byteIndex);
}
function codePointFromSurrogate(string, high, index, endIndex, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  if (!(55296 <= high ? high <= 56319 : false) || index >= endIndex) {
    return malformed(0, index, throwOnMalformed);
  }
  // Inline function 'kotlin.code' call
  var this_0 = charCodeAt(string, index);
  var low = Char__toInt_impl_vasixd(this_0);
  if (!(56320 <= low ? low <= 57343 : false)) {
    return malformed(0, index, throwOnMalformed);
  }
  return 65536 + ((high & 1023) << 10) | 0 | low & 1023;
}
function malformed(size, index, throwOnMalformed) {
  _init_properties_utf8Encoding_kt__9thjs4();
  if (throwOnMalformed)
    throw new CharacterCodingException('Malformed sequence starting at ' + (index - 1 | 0));
  return -size | 0;
}
var properties_initialized_utf8Encoding_kt_eee1vq;
function _init_properties_utf8Encoding_kt__9thjs4() {
  if (!properties_initialized_utf8Encoding_kt_eee1vq) {
    properties_initialized_utf8Encoding_kt_eee1vq = true;
    // Inline function 'kotlin.byteArrayOf' call
    REPLACEMENT_BYTE_SEQUENCE = new Int8Array([-17, -65, -67]);
  }
}
function AbstractCollection$toString$lambda(this$0) {
  return function (it) {
    return it === this$0 ? '(this Collection)' : toString_0(it);
  };
}
function AbstractCollection() {
}
protoOf(AbstractCollection).r = function (element) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(this, Collection)) {
      tmp = this.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var element_0 = _iterator__ex2g4s.i();
      if (equals(element_0, element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).n1 = function (elements) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(elements, Collection)) {
      tmp = elements.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!this.r(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).l = function () {
  return this.k() === 0;
};
protoOf(AbstractCollection).toString = function () {
  return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
};
protoOf(AbstractCollection).toArray = function () {
  return collectionToArray(this);
};
function IteratorImpl_0($outer) {
  this.n7_1 = $outer;
  this.m7_1 = 0;
}
protoOf(IteratorImpl_0).h = function () {
  return this.m7_1 < this.n7_1.k();
};
protoOf(IteratorImpl_0).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var _unary__edvuaz = this.m7_1;
  this.m7_1 = _unary__edvuaz + 1 | 0;
  return this.n7_1.j(_unary__edvuaz);
};
function ListIteratorImpl_0($outer, index) {
  this.q7_1 = $outer;
  IteratorImpl_0.call(this, $outer);
  Companion_instance_5.c3(index, this.q7_1.k());
  this.m7_1 = index;
}
protoOf(ListIteratorImpl_0).d3 = function () {
  return this.m7_1 > 0;
};
protoOf(ListIteratorImpl_0).e3 = function () {
  if (!this.d3())
    throw NoSuchElementException_init_$Create$();
  this.m7_1 = this.m7_1 - 1 | 0;
  return this.q7_1.j(this.m7_1);
};
function Companion_5() {
  this.i2_1 = 2147483639;
}
protoOf(Companion_5).w3 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).c3 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).j2 = function (fromIndex, toIndex, size) {
  if (fromIndex < 0 || toIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
  }
  if (fromIndex > toIndex) {
    throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
  }
};
protoOf(Companion_5).o5 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_5).i3 = function (c) {
  var hashCode = 1;
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var e = _iterator__ex2g4s.i();
    var tmp = imul_0(31, hashCode);
    var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_5).h3 = function (c, other) {
  if (!(c.k() === other.k()))
    return false;
  var otherIterator = other.g();
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var elem = _iterator__ex2g4s.i();
    var elemOther = otherIterator.i();
    if (!equals(elem, elemOther)) {
      return false;
    }
  }
  return true;
};
var Companion_instance_5;
function Companion_getInstance_5() {
  return Companion_instance_5;
}
function AbstractList() {
  AbstractCollection.call(this);
}
protoOf(AbstractList).g = function () {
  return new IteratorImpl_0(this);
};
protoOf(AbstractList).s = function (element) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (equals(item, element)) {
        tmp$ret$0 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$0 = -1;
  }
  return tmp$ret$0;
};
protoOf(AbstractList).q = function (index) {
  return new ListIteratorImpl_0(this, index);
};
protoOf(AbstractList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_5.h3(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_5.i3(this);
};
function AbstractMap$values$1$iterator$1($entryIterator) {
  this.r7_1 = $entryIterator;
}
protoOf(AbstractMap$values$1$iterator$1).h = function () {
  return this.r7_1.h();
};
protoOf(AbstractMap$values$1$iterator$1).i = function () {
  return this.r7_1.i().p1();
};
function toString_2($this, entry) {
  return toString_3($this, entry.o1()) + '=' + toString_3($this, entry.p1());
}
function toString_3($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp0 = $this.u1();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (equals(element.o1(), key)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
}
function Companion_6() {
}
var Companion_instance_6;
function Companion_getInstance_6() {
  return Companion_instance_6;
}
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return toString_2(this$0, it);
  };
}
function AbstractMap$values$1(this$0) {
  this.s7_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(AbstractMap$values$1).h4 = function (element) {
  return this.s7_1.r1(element);
};
protoOf(AbstractMap$values$1).r = function (element) {
  if (!true)
    return false;
  return this.h4(element);
};
protoOf(AbstractMap$values$1).g = function () {
  var entryIterator = this.s7_1.u1().g();
  return new AbstractMap$values$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$values$1).k = function () {
  return this.s7_1.k();
};
function AbstractMap() {
  this.q3_1 = null;
  this.r3_1 = null;
}
protoOf(AbstractMap).q1 = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).r1 = function (value) {
  var tmp0 = this.u1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (equals(element.p1(), value)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).s3 = function (entry) {
  if (!(!(entry == null) ? isInterface(entry, Entry) : false))
    return false;
  var key = entry.o1();
  var value = entry.p1();
  // Inline function 'kotlin.collections.get' call
  var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).s1(key);
  if (!equals(value, ourValue)) {
    return false;
  }
  var tmp;
  if (ourValue == null) {
    // Inline function 'kotlin.collections.containsKey' call
    tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).q1(key);
  } else {
    tmp = false;
  }
  if (tmp) {
    return false;
  }
  return true;
};
protoOf(AbstractMap).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtMap) : false))
    return false;
  if (!(this.k() === other.k()))
    return false;
  var tmp0 = other.u1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!this.s3(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).s1 = function (key) {
  var tmp0_safe_receiver = implFindEntry(this, key);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p1();
};
protoOf(AbstractMap).hashCode = function () {
  return hashCode_0(this.u1());
};
protoOf(AbstractMap).l = function () {
  return this.k() === 0;
};
protoOf(AbstractMap).k = function () {
  return this.u1().k();
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.u1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
protoOf(AbstractMap).t1 = function () {
  if (this.r3_1 == null) {
    var tmp = this;
    tmp.r3_1 = new AbstractMap$values$1(this);
  }
  return ensureNotNull(this.r3_1);
};
function Companion_7() {
}
protoOf(Companion_7).u3 = function (c) {
  var hashCode = 0;
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = hashCode;
    var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_7).t3 = function (c, other) {
  if (!(c.k() === other.k()))
    return false;
  return c.n1(other);
};
var Companion_instance_7;
function Companion_getInstance_7() {
  return Companion_instance_7;
}
function get_lastIndex_4(_this__u8e3s4) {
  return _this__u8e3s4.k() - 1 | 0;
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function collectionToArrayCommonImpl(collection) {
  if (collection.l()) {
    // Inline function 'kotlin.emptyArray' call
    return [];
  }
  // Inline function 'kotlin.arrayOfNulls' call
  var size = collection.k();
  var destination = Array(size);
  var iterator = collection.g();
  var index = 0;
  while (iterator.h()) {
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    destination[_unary__edvuaz] = iterator.i();
  }
  return destination;
}
function listOf_0(elements) {
  return elements.length > 0 ? asList(elements) : emptyList();
}
function get_indices_3(_this__u8e3s4) {
  return numberRangeToNumber(0, _this__u8e3s4.k() - 1 | 0);
}
function emptyList() {
  return EmptyList_getInstance();
}
function listOfNotNull(element) {
  return !(element == null) ? listOf(element) : emptyList();
}
function listOfNotNull_0(elements) {
  return filterNotNull(elements);
}
function mutableListOf(elements) {
  var tmp;
  if (elements.length === 0) {
    tmp = ArrayList_init_$Create$();
  } else {
    // Inline function 'kotlin.collections.asArrayList' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = new ArrayList(elements);
  }
  return tmp;
}
function EmptyList() {
  EmptyList_instance = this;
  this.t7_1 = new Long(-1478467534, -1720727600);
}
protoOf(EmptyList).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtList) : false) {
    tmp = other.l();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyList).hashCode = function () {
  return 1;
};
protoOf(EmptyList).toString = function () {
  return '[]';
};
protoOf(EmptyList).k = function () {
  return 0;
};
protoOf(EmptyList).l = function () {
  return true;
};
protoOf(EmptyList).u7 = function (element) {
  return false;
};
protoOf(EmptyList).r = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.u7(tmp);
};
protoOf(EmptyList).j = function (index) {
  throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
};
protoOf(EmptyList).v7 = function (element) {
  return -1;
};
protoOf(EmptyList).s = function (element) {
  if (!false)
    return -1;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.v7(tmp);
};
protoOf(EmptyList).g = function () {
  return EmptyIterator_instance;
};
protoOf(EmptyList).q = function (index) {
  if (!(index === 0))
    throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
  return EmptyIterator_instance;
};
var EmptyList_instance;
function EmptyList_getInstance() {
  if (EmptyList_instance == null)
    new EmptyList();
  return EmptyList_instance;
}
function EmptyIterator() {
}
protoOf(EmptyIterator).h = function () {
  return false;
};
protoOf(EmptyIterator).d3 = function () {
  return false;
};
protoOf(EmptyIterator).i = function () {
  throw NoSuchElementException_init_$Create$();
};
protoOf(EmptyIterator).e3 = function () {
  throw NoSuchElementException_init_$Create$();
};
var EmptyIterator_instance;
function EmptyIterator_getInstance() {
  return EmptyIterator_instance;
}
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.k()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.j(0));
    default:
      return _this__u8e3s4;
  }
}
function throwCountOverflow() {
  throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
}
function IndexedValue(index, value) {
  this.w7_1 = index;
  this.x7_1 = value;
}
protoOf(IndexedValue).y7 = function () {
  return this.w7_1;
};
protoOf(IndexedValue).z7 = function () {
  return this.x7_1;
};
protoOf(IndexedValue).toString = function () {
  return 'IndexedValue(index=' + this.w7_1 + ', value=' + toString_0(this.x7_1) + ')';
};
protoOf(IndexedValue).hashCode = function () {
  var result = this.w7_1;
  result = imul_0(result, 31) + (this.x7_1 == null ? 0 : hashCode_0(this.x7_1)) | 0;
  return result;
};
protoOf(IndexedValue).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof IndexedValue))
    return false;
  if (!(this.w7_1 === other.w7_1))
    return false;
  if (!equals(this.x7_1, other.x7_1))
    return false;
  return true;
};
function collectionSizeOrDefault(_this__u8e3s4, default_0) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.k();
  } else {
    tmp = default_0;
  }
  return tmp;
}
function IndexingIterable(iteratorFactory) {
  this.a8_1 = iteratorFactory;
}
protoOf(IndexingIterable).g = function () {
  return new IndexingIterator(this.a8_1());
};
function IndexingIterator(iterator) {
  this.b8_1 = iterator;
  this.c8_1 = 0;
}
protoOf(IndexingIterator).h = function () {
  return this.b8_1.h();
};
protoOf(IndexingIterator).i = function () {
  var _unary__edvuaz = this.c8_1;
  this.c8_1 = _unary__edvuaz + 1 | 0;
  return new IndexedValue(checkIndexOverflow(_unary__edvuaz), this.b8_1.i());
};
function getOrImplicitDefault(_this__u8e3s4, key) {
  if (isInterface(_this__u8e3s4, MapWithDefault))
    return _this__u8e3s4.d8(key);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.getOrElseIfMissing' call
    var value = _this__u8e3s4.s1(key);
    if (value == null && !_this__u8e3s4.q1(key)) {
      throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
    } else {
      tmp$ret$0 = value;
      break $l$block_0;
    }
  }
  return tmp$ret$0;
}
function MapWithDefault() {
}
function mapOf(pairs) {
  return pairs.length > 0 ? toMap(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
}
function getValue(_this__u8e3s4, key) {
  return getOrImplicitDefault(_this__u8e3s4, key);
}
function toMap(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  putAll(destination, _this__u8e3s4);
  return destination;
}
function emptyMap() {
  var tmp = EmptyMap_getInstance();
  return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
}
function putAll(_this__u8e3s4, pairs) {
  var inductionVariable = 0;
  var last = pairs.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = pairs[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var key = _destruct__k2r9zo.y7();
    var value = _destruct__k2r9zo.z7();
    _this__u8e3s4.o3(key, value);
  }
}
function EmptyMap() {
  EmptyMap_instance = this;
  this.g8_1 = new Long(-888910638, 1920087921);
}
protoOf(EmptyMap).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtMap) : false) {
    tmp = other.l();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyMap).hashCode = function () {
  return 0;
};
protoOf(EmptyMap).toString = function () {
  return '{}';
};
protoOf(EmptyMap).k = function () {
  return 0;
};
protoOf(EmptyMap).l = function () {
  return true;
};
protoOf(EmptyMap).h8 = function (key) {
  return false;
};
protoOf(EmptyMap).q1 = function (key) {
  if (!true)
    return false;
  return this.h8(key);
};
protoOf(EmptyMap).i8 = function (key) {
  return null;
};
protoOf(EmptyMap).s1 = function (key) {
  if (!true)
    return null;
  return this.i8(key);
};
protoOf(EmptyMap).u1 = function () {
  return EmptySet_getInstance();
};
protoOf(EmptyMap).t1 = function () {
  return EmptyList_getInstance();
};
var EmptyMap_instance;
function EmptyMap_getInstance() {
  if (EmptyMap_instance == null)
    new EmptyMap();
  return EmptyMap_instance;
}
function removeAll(_this__u8e3s4, predicate) {
  return filterInPlace(_this__u8e3s4, predicate, true);
}
function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
  if (!isInterface(_this__u8e3s4, RandomAccess)) {
    return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
  }
  var writeIndex = 0;
  var inductionVariable = 0;
  var last = get_lastIndex_4(_this__u8e3s4);
  if (inductionVariable <= last)
    $l$loop: do {
      var readIndex = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = _this__u8e3s4.j(readIndex);
      if (predicate(element) === predicateResultToRemove)
        continue $l$loop;
      if (!(writeIndex === readIndex)) {
        _this__u8e3s4.k2(writeIndex, element);
      }
      writeIndex = writeIndex + 1 | 0;
    }
     while (!(readIndex === last));
  if (writeIndex < _this__u8e3s4.k()) {
    var inductionVariable_0 = get_lastIndex_4(_this__u8e3s4);
    var last_0 = writeIndex;
    if (last_0 <= inductionVariable_0)
      do {
        var removeIndex = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + -1 | 0;
        _this__u8e3s4.x2(removeIndex);
      }
       while (!(removeIndex === last_0));
    return true;
  } else {
    return false;
  }
}
function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
  var result = false;
  // Inline function 'kotlin.with' call
  var $this$with = _this__u8e3s4.g();
  while ($this$with.h())
    if (predicate($this$with.i()) === predicateResultToRemove) {
      $this$with.r2();
      result = true;
    }
  return result;
}
function removeLast(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4.l()) {
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  } else {
    tmp = _this__u8e3s4.x2(get_lastIndex_4(_this__u8e3s4));
  }
  return tmp;
}
function addAll(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection))
    return _this__u8e3s4.p(elements);
  else {
    var result = false;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (_this__u8e3s4.f(item))
        result = true;
    }
    return result;
  }
}
function IntIterator() {
}
protoOf(IntIterator).i = function () {
  return this.j8();
};
function setOf_0(elements) {
  return toSet(elements);
}
function EmptySet() {
  EmptySet_instance = this;
  this.k8_1 = new Long(1993859828, 793161749);
}
protoOf(EmptySet).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtSet) : false) {
    tmp = other.l();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptySet).hashCode = function () {
  return 0;
};
protoOf(EmptySet).toString = function () {
  return '[]';
};
protoOf(EmptySet).k = function () {
  return 0;
};
protoOf(EmptySet).l = function () {
  return true;
};
protoOf(EmptySet).u7 = function (element) {
  return false;
};
protoOf(EmptySet).r = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.u7(tmp);
};
protoOf(EmptySet).l8 = function (elements) {
  return elements.l();
};
protoOf(EmptySet).n1 = function (elements) {
  return this.l8(elements);
};
protoOf(EmptySet).g = function () {
  return EmptyIterator_instance;
};
var EmptySet_instance;
function EmptySet_getInstance() {
  if (EmptySet_instance == null)
    new EmptySet();
  return EmptySet_instance;
}
function emptySet() {
  return EmptySet_getInstance();
}
function hashSetOf(elements) {
  return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
}
function checkWindowSizeStep(size, step) {
  // Inline function 'kotlin.require' call
  if (!(size > 0 && step > 0)) {
    var message = !(size === step) ? 'Both size ' + size + ' and step ' + step + ' must be greater than zero.' : 'size ' + size + ' must be greater than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function compareBy(selectors) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(selectors.length > 0)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp = compareBy$lambda(selectors);
  return new sam$kotlin_Comparator$0_0(tmp);
}
function compareValues(a, b) {
  if (a == null)
    return b == null ? 0 : -1;
  if (b == null)
    return 1;
  return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
}
function compareValuesByImpl(a, b, selectors) {
  var inductionVariable = 0;
  var last = selectors.length;
  while (inductionVariable < last) {
    var fn = selectors[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var v1 = fn(a);
    var v2 = fn(b);
    var diff = compareValues(v1, v2);
    if (!(diff === 0))
      return diff;
  }
  return 0;
}
function naturalOrder() {
  var tmp = NaturalOrderComparator_instance;
  return isInterface(tmp, Comparator) ? tmp : THROW_CCE();
}
function NaturalOrderComparator() {
}
protoOf(NaturalOrderComparator).m8 = function (a, b) {
  return compareTo(a, b);
};
protoOf(NaturalOrderComparator).compare = function (a, b) {
  var tmp = (!(a == null) ? isComparable(a) : false) ? a : THROW_CCE();
  return this.m8(tmp, (!(b == null) ? isComparable(b) : false) ? b : THROW_CCE());
};
var NaturalOrderComparator_instance;
function NaturalOrderComparator_getInstance() {
  return NaturalOrderComparator_instance;
}
function sam$kotlin_Comparator$0_0(function_0) {
  this.n8_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).l7 = function (a, b) {
  return this.n8_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.l7(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).f2 = function () {
  return this.n8_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.f2(), other.f2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
  return hashCode_0(this.f2());
};
function compareBy$lambda($selectors) {
  return function (a, b) {
    return compareValuesByImpl(a, b, $selectors);
  };
}
function EnumEntriesList(entries) {
  AbstractList.call(this);
  this.o8_1 = entries;
}
protoOf(EnumEntriesList).k = function () {
  return this.o8_1.length;
};
protoOf(EnumEntriesList).j = function (index) {
  Companion_instance_5.w3(index, this.o8_1.length);
  return this.o8_1[index];
};
protoOf(EnumEntriesList).p8 = function (element) {
  if (element === null)
    return false;
  var target = getOrNull(this.o8_1, element.w1_1);
  return target === element;
};
protoOf(EnumEntriesList).r = function (element) {
  if (!(element instanceof Enum))
    return false;
  return this.p8(element instanceof Enum ? element : THROW_CCE());
};
protoOf(EnumEntriesList).q8 = function (element) {
  if (element === null)
    return -1;
  var ordinal = element.w1_1;
  var target = getOrNull(this.o8_1, ordinal);
  return target === element ? ordinal : -1;
};
protoOf(EnumEntriesList).s = function (element) {
  if (!(element instanceof Enum))
    return -1;
  return this.q8(element instanceof Enum ? element : THROW_CCE());
};
function enumEntries(entries) {
  return new EnumEntriesList(entries);
}
function getProgressionLastElement(start, end, step) {
  var tmp;
  if (step > 0) {
    tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
  } else if (step < 0) {
    tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
  } else {
    throw IllegalArgumentException_init_$Create$_0('Step is zero.');
  }
  return tmp;
}
function differenceModulo(a, b, c) {
  return mod(mod(a, c) - mod(b, c) | 0, c);
}
function mod(a, b) {
  var mod = a % b | 0;
  return mod >= 0 ? mod : mod + b | 0;
}
function Default() {
  Default_instance = this;
  Random.call(this);
  this.r8_1 = defaultPlatformRandom();
}
protoOf(Default).s8 = function (bitCount) {
  return this.r8_1.s8(bitCount);
};
protoOf(Default).j8 = function () {
  return this.r8_1.j8();
};
protoOf(Default).t8 = function (until) {
  return this.r8_1.t8(until);
};
protoOf(Default).u8 = function (from, until) {
  return this.r8_1.u8(from, until);
};
protoOf(Default).v8 = function () {
  return this.r8_1.v8();
};
var Default_instance;
function Default_getInstance() {
  if (Default_instance == null)
    new Default();
  return Default_instance;
}
function Random() {
  Default_getInstance();
}
protoOf(Random).j8 = function () {
  return this.s8(32);
};
protoOf(Random).t8 = function (until) {
  return this.u8(0, until);
};
protoOf(Random).u8 = function (from, until) {
  checkRangeBounds(from, until);
  var n = until - from | 0;
  if (n > 0 || n === -2147483648) {
    var tmp;
    if ((n & (-n | 0)) === n) {
      var bitCount = fastLog2(n);
      tmp = this.s8(bitCount);
    } else {
      var v;
      do {
        var bits = this.j8() >>> 1 | 0;
        v = bits % n | 0;
      }
       while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
      tmp = v;
    }
    var rnd = tmp;
    return from + rnd | 0;
  } else {
    while (true) {
      var rnd_0 = this.j8();
      if (from <= rnd_0 ? rnd_0 < until : false)
        return rnd_0;
    }
  }
};
protoOf(Random).v8 = function () {
  return doubleFromParts(this.s8(26), this.s8(27));
};
function Random_0(seed) {
  return XorWowRandom_init_$Create$(seed, seed >> 31);
}
function checkRangeBounds(from, until) {
  // Inline function 'kotlin.require' call
  if (!(until > from)) {
    var message = boundsErrorMessage(from, until);
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function fastLog2(value) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return 31 - clz32(value) | 0;
}
function boundsErrorMessage(from, until) {
  return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
}
function takeUpperBits(_this__u8e3s4, bitCount) {
  return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
}
function XorWowRandom_init_$Init$(seed1, seed2, $this) {
  XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
  return $this;
}
function XorWowRandom_init_$Create$(seed1, seed2) {
  return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
}
function checkInvariants($this) {
  // Inline function 'kotlin.require' call
  if (!!(($this.w8_1 | $this.x8_1 | $this.y8_1 | $this.z8_1 | $this.a9_1) === 0)) {
    var message = 'Initial state must have at least one non-zero element.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function Companion_8() {
  Companion_instance_8 = this;
  this.c9_1 = new Long(0, 0);
}
var Companion_instance_8;
function Companion_getInstance_8() {
  if (Companion_instance_8 == null) {
    Default_getInstance();
    new Companion_8();
  }
  return Companion_instance_8;
}
function XorWowRandom(x, y, z, w, v, addend) {
  Companion_getInstance_8();
  Random.call(this);
  this.w8_1 = x;
  this.x8_1 = y;
  this.y8_1 = z;
  this.z8_1 = w;
  this.a9_1 = v;
  this.b9_1 = addend;
  checkInvariants(this);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 64)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.j8();
    }
     while (inductionVariable < 64);
}
protoOf(XorWowRandom).j8 = function () {
  var t = this.w8_1;
  t = t ^ (t >>> 2 | 0);
  this.w8_1 = this.x8_1;
  this.x8_1 = this.y8_1;
  this.y8_1 = this.z8_1;
  var v0 = this.a9_1;
  this.z8_1 = v0;
  t = t ^ t << 1 ^ v0 ^ v0 << 4;
  this.a9_1 = t;
  this.b9_1 = this.b9_1 + 362437 | 0;
  return t + this.b9_1 | 0;
};
protoOf(XorWowRandom).s8 = function (bitCount) {
  return takeUpperBits(this.j8(), bitCount);
};
function Companion_9() {
  Companion_instance_9 = this;
  this.t_1 = new IntRange(1, 0);
}
var Companion_instance_9;
function Companion_getInstance_9() {
  if (Companion_instance_9 == null) {
    Companion_instance_10;
    new Companion_9();
  }
  return Companion_instance_9;
}
function IntRange(start, endInclusive) {
  Companion_getInstance_9();
  IntProgression.call(this, start, endInclusive, 1);
}
protoOf(IntRange).g9 = function () {
  return this.v_1;
};
protoOf(IntRange).h9 = function () {
  return this.w_1;
};
protoOf(IntRange).l = function () {
  return this.v_1 > this.w_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.l() && other.l() || (this.v_1 === other.v_1 && this.w_1 === other.w_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.l() ? -1 : imul_0(31, this.v_1) + this.w_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.v_1 + '..' + this.w_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.i9_1 = step;
  this.j9_1 = last;
  this.k9_1 = this.i9_1 > 0 ? first <= last : first >= last;
  this.l9_1 = this.k9_1 ? first : this.j9_1;
}
protoOf(IntProgressionIterator).h = function () {
  return this.k9_1;
};
protoOf(IntProgressionIterator).j8 = function () {
  var value = this.l9_1;
  if (value === this.j9_1) {
    if (!this.k9_1)
      throw NoSuchElementException_init_$Create$();
    this.k9_1 = false;
  } else {
    this.l9_1 = this.l9_1 + this.i9_1 | 0;
  }
  return value;
};
function Companion_10() {
}
protoOf(Companion_10).u = function (rangeStart, rangeEnd, step) {
  return new IntProgression(rangeStart, rangeEnd, step);
};
var Companion_instance_10;
function Companion_getInstance_10() {
  return Companion_instance_10;
}
function IntProgression(start, endInclusive, step) {
  if (step === 0)
    throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
  if (step === -2147483648)
    throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
  this.v_1 = start;
  this.w_1 = getProgressionLastElement(start, endInclusive, step);
  this.x_1 = step;
}
protoOf(IntProgression).g = function () {
  return new IntProgressionIterator(this.v_1, this.w_1, this.x_1);
};
protoOf(IntProgression).l = function () {
  return this.x_1 > 0 ? this.v_1 > this.w_1 : this.v_1 < this.w_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.l() && other.l() || (this.v_1 === other.v_1 && this.w_1 === other.w_1 && this.x_1 === other.x_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.l() ? -1 : imul_0(31, imul_0(31, this.v_1) + this.w_1 | 0) + this.x_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.x_1 > 0 ? '' + this.v_1 + '..' + this.w_1 + ' step ' + this.x_1 : '' + this.v_1 + ' downTo ' + this.w_1 + ' step ' + (-this.x_1 | 0);
};
function rangeTo(_this__u8e3s4, that) {
  return new ClosedDoubleRange(_this__u8e3s4, that);
}
function checkStepIsPositive(isPositive, step) {
  if (!isPositive)
    throw IllegalArgumentException_init_$Create$_0('Step must be positive, was: ' + toString_1(step) + '.');
}
function ClosedDoubleRange(start, endInclusive) {
  this.m9_1 = start;
  this.n9_1 = endInclusive;
}
protoOf(ClosedDoubleRange).g9 = function () {
  return this.m9_1;
};
protoOf(ClosedDoubleRange).h9 = function () {
  return this.n9_1;
};
protoOf(ClosedDoubleRange).l = function () {
  return !(this.m9_1 <= this.n9_1);
};
protoOf(ClosedDoubleRange).equals = function (other) {
  var tmp;
  if (other instanceof ClosedDoubleRange) {
    tmp = this.l() && other.l() || (this.m9_1 === other.m9_1 && this.n9_1 === other.n9_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(ClosedDoubleRange).hashCode = function () {
  return this.l() ? -1 : imul_0(31, getNumberHashCode(this.m9_1)) + getNumberHashCode(this.n9_1) | 0;
};
protoOf(ClosedDoubleRange).toString = function () {
  return '' + this.m9_1 + '..' + this.n9_1;
};
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null))
    _this__u8e3s4.e(transform(element));
  else {
    if (element == null ? true : isCharSequence(element))
      _this__u8e3s4.e(element);
    else {
      if (element instanceof Char)
        _this__u8e3s4.p6(element.b1_1);
      else {
        _this__u8e3s4.e(toString_1(element));
      }
    }
  }
}
function equals_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (_this__u8e3s4 === other)
    return true;
  if (!ignoreCase)
    return false;
  var thisUpper = uppercaseChar(_this__u8e3s4);
  var otherUpper = uppercaseChar(other);
  var tmp;
  if (thisUpper === otherUpper) {
    tmp = true;
  } else {
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$1 = toString(thisUpper).toLowerCase();
    var tmp_0 = charCodeAt(tmp$ret$1, 0);
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$5 = toString(otherUpper).toLowerCase();
    tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
  }
  return tmp;
}
function toIntOrNull(_this__u8e3s4) {
  return toIntOrNull_0(_this__u8e3s4, 10);
}
function toIntOrNull_0(_this__u8e3s4, radix) {
  checkRadix(radix);
  var length = _this__u8e3s4.length;
  if (length === 0)
    return null;
  var start;
  var isNegative;
  var limit;
  var firstChar = charCodeAt(_this__u8e3s4, 0);
  if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
    if (length === 1)
      return null;
    start = 1;
    if (firstChar === _Char___init__impl__6a9atx(45)) {
      isNegative = true;
      limit = -2147483648;
    } else if (firstChar === _Char___init__impl__6a9atx(43)) {
      isNegative = false;
      limit = -2147483647;
    } else
      return null;
  } else {
    start = 0;
    isNegative = false;
    limit = -2147483647;
  }
  var limitForMaxRadix = -59652323;
  var limitBeforeMul = limitForMaxRadix;
  var result = 0;
  var inductionVariable = start;
  if (inductionVariable < length)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
      if (digit < 0)
        return null;
      if (result < limitBeforeMul) {
        if (limitBeforeMul === limitForMaxRadix) {
          limitBeforeMul = limit / radix | 0;
          if (result < limitBeforeMul) {
            return null;
          }
        } else {
          return null;
        }
      }
      result = imul_0(result, radix);
      if (result < (limit + digit | 0))
        return null;
      result = result - digit | 0;
    }
     while (inductionVariable < length);
  return isNegative ? result : -result | 0;
}
function numberFormatError(input) {
  throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
}
function indexOf_2(_this__u8e3s4, char, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    // Inline function 'kotlin.charArrayOf' call
    var tmp$ret$0 = charArrayOf([char]);
    tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(str, startIndex);
  }
  return tmp;
}
function contains_0(_this__u8e3s4, char, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return indexOf_2(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
}
function lines(_this__u8e3s4) {
  return toList_0(lineSequence(_this__u8e3s4));
}
function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  if (delimiters.length === 1) {
    var delimiter = delimiters[0];
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(delimiter) > 0) {
      return split_0(_this__u8e3s4, delimiter, ignoreCase, limit);
    }
  }
  // Inline function 'kotlin.collections.map' call
  var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$3 = substring_1(_this__u8e3s4, item);
    destination.f(tmp$ret$3);
  }
  return destination;
}
function padStart(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
}
function substringBefore(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = indexOf_2(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, 0, index);
}
function substringAfter(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = indexOf_2(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, index + 1 | 0, _this__u8e3s4.length);
}
function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (!ignoreCase && chars.length === 1) {
    tmp = typeof _this__u8e3s4 === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var char = single(chars);
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.indexOf(str, startIndex);
  }
  var inductionVariable = coerceAtLeast(startIndex, 0);
  var last = get_lastIndex_5(_this__u8e3s4);
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var charAtIndex = charSequenceGet(_this__u8e3s4, index);
      var tmp$ret$3;
      $l$block: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable_0 = 0;
        var last_0 = chars.length;
        while (inductionVariable_0 < last_0) {
          var element = chars[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals_0(element, charAtIndex, ignoreCase)) {
            tmp$ret$3 = true;
            break $l$block;
          }
        }
        tmp$ret$3 = false;
      }
      if (tmp$ret$3)
        return index;
    }
     while (!(index === last));
  return -1;
}
function lineSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new lineSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
  requireNonNegativeLimit(limit);
  var currentOffset = 0;
  var nextIndex = indexOf_3(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  if (nextIndex === -1 || limit === 1) {
    return listOf(toString_1(_this__u8e3s4));
  }
  var isLimited = limit > 0;
  var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
  $l$loop: do {
    var tmp2 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex = nextIndex;
    var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
    result.f(tmp$ret$0);
    currentOffset = nextIndex + delimiter.length | 0;
    if (isLimited && result.k() === (limit - 1 | 0))
      break $l$loop;
    nextIndex = indexOf_3(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  }
   while (!(nextIndex === -1));
  var tmp2_0 = currentOffset;
  // Inline function 'kotlin.text.substring' call
  var endIndex_0 = charSequenceLength(_this__u8e3s4);
  var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
  result.f(tmp$ret$1);
  return result;
}
function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  requireNonNegativeLimit(limit);
  var delimitersList = asList(delimiters);
  return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimitersList, ignoreCase));
}
function substring_1(_this__u8e3s4, range) {
  return toString_1(charSequenceSubSequence(_this__u8e3s4, range.g9(), range.h9() + 1 | 0));
}
function padStart_0(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  if (length < 0)
    throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
  if (length <= charSequenceLength(_this__u8e3s4))
    return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
  var sb = StringBuilder_init_$Create$(length);
  var inductionVariable = 1;
  var last = length - charSequenceLength(_this__u8e3s4) | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      sb.p6(padChar);
    }
     while (!(i === last));
  sb.e(_this__u8e3s4);
  return sb;
}
function trim(_this__u8e3s4) {
  // Inline function 'kotlin.text.trim' call
  var startIndex = 0;
  var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
  var startFound = false;
  $l$loop: while (startIndex <= endIndex) {
    var index = !startFound ? startIndex : endIndex;
    var p0 = charSequenceGet(_this__u8e3s4, index);
    var match = isWhitespace(p0);
    if (!startFound) {
      if (!match)
        startFound = true;
      else
        startIndex = startIndex + 1 | 0;
    } else {
      if (!match)
        break $l$loop;
      else
        endIndex = endIndex - 1 | 0;
    }
  }
  return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
}
function get_lastIndex_5(_this__u8e3s4) {
  return charSequenceLength(_this__u8e3s4) - 1 | 0;
}
function State() {
  this.o9_1 = 0;
  this.p9_1 = 1;
  this.q9_1 = 2;
}
var State_instance;
function State_getInstance() {
  return State_instance;
}
function LinesIterator(string) {
  this.r9_1 = string;
  this.s9_1 = 0;
  this.t9_1 = 0;
  this.u9_1 = 0;
  this.v9_1 = 0;
}
protoOf(LinesIterator).h = function () {
  if (!(this.s9_1 === 0)) {
    return this.s9_1 === 1;
  }
  if (this.v9_1 < 0) {
    this.s9_1 = 2;
    return false;
  }
  var _delimiterLength = -1;
  var _delimiterStartIndex = charSequenceLength(this.r9_1);
  var inductionVariable = this.t9_1;
  var last = charSequenceLength(this.r9_1);
  if (inductionVariable < last)
    $l$loop: do {
      var idx = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var c = charSequenceGet(this.r9_1, idx);
      if (c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13)) {
        _delimiterLength = c === _Char___init__impl__6a9atx(13) && (idx + 1 | 0) < charSequenceLength(this.r9_1) && charSequenceGet(this.r9_1, idx + 1 | 0) === _Char___init__impl__6a9atx(10) ? 2 : 1;
        _delimiterStartIndex = idx;
        break $l$loop;
      }
    }
     while (inductionVariable < last);
  this.s9_1 = 1;
  this.v9_1 = _delimiterLength;
  this.u9_1 = _delimiterStartIndex;
  return true;
};
protoOf(LinesIterator).i = function () {
  if (!this.h()) {
    throw NoSuchElementException_init_$Create$();
  }
  this.s9_1 = 0;
  var lastIndex = this.u9_1;
  var firstIndex = this.t9_1;
  this.t9_1 = this.u9_1 + this.v9_1 | 0;
  // Inline function 'kotlin.text.substring' call
  var this_0 = this.r9_1;
  return toString_1(charSequenceSubSequence(this_0, firstIndex, lastIndex));
};
function requireNonNegativeLimit(limit) {
  // Inline function 'kotlin.require' call
  if (!(limit >= 0)) {
    var message = 'Limit must be non-negative, but was ' + limit;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function indexOf_3(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_4(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(string, startIndex);
  }
  return tmp;
}
function calcNext($this) {
  if ($this.y9_1 < 0) {
    $this.w9_1 = 0;
    $this.z9_1 = null;
  } else {
    var tmp;
    var tmp_0;
    if ($this.ba_1.ea_1 > 0) {
      $this.aa_1 = $this.aa_1 + 1 | 0;
      tmp_0 = $this.aa_1 >= $this.ba_1.ea_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = $this.y9_1 > charSequenceLength($this.ba_1.ca_1);
    }
    if (tmp) {
      $this.z9_1 = numberRangeToNumber($this.x9_1, get_lastIndex_5($this.ba_1.ca_1));
      $this.y9_1 = -1;
    } else {
      var match = $this.ba_1.fa_1($this.ba_1.ca_1, $this.y9_1);
      if (match == null) {
        $this.z9_1 = numberRangeToNumber($this.x9_1, get_lastIndex_5($this.ba_1.ca_1));
        $this.y9_1 = -1;
      } else {
        var index = match.y7();
        var length = match.z7();
        $this.z9_1 = until($this.x9_1, index);
        $this.x9_1 = index + length | 0;
        $this.y9_1 = $this.x9_1 + (length === 0 ? 1 : 0) | 0;
      }
    }
    $this.w9_1 = 1;
  }
}
function DelimitedRangesSequence$iterator$1(this$0) {
  this.ba_1 = this$0;
  this.w9_1 = -1;
  this.x9_1 = coerceIn_0(this$0.da_1, 0, charSequenceLength(this$0.ca_1));
  this.y9_1 = this.x9_1;
  this.z9_1 = null;
  this.aa_1 = 0;
}
protoOf(DelimitedRangesSequence$iterator$1).i = function () {
  if (this.w9_1 === -1) {
    calcNext(this);
  }
  if (this.w9_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.z9_1;
  var result = tmp instanceof IntRange ? tmp : THROW_CCE();
  this.z9_1 = null;
  this.w9_1 = -1;
  return result;
};
protoOf(DelimitedRangesSequence$iterator$1).h = function () {
  if (this.w9_1 === -1) {
    calcNext(this);
  }
  return this.w9_1 === 1;
};
function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
  this.ca_1 = input;
  this.da_1 = startIndex;
  this.ea_1 = limit;
  this.fa_1 = getNextMatch;
}
protoOf(DelimitedRangesSequence).g = function () {
  return new DelimitedRangesSequence$iterator$1(this);
};
function findAnyOf(_this__u8e3s4, strings, startIndex, ignoreCase, last) {
  if (!ignoreCase && strings.k() === 1) {
    var string = single_0(strings);
    var index = !last ? indexOf_3(_this__u8e3s4, string, startIndex) : lastIndexOf(_this__u8e3s4, string, startIndex);
    return index < 0 ? null : to(index, string);
  }
  var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), charSequenceLength(_this__u8e3s4)) : downTo(coerceAtMost(startIndex, get_lastIndex_5(_this__u8e3s4)), 0);
  if (typeof _this__u8e3s4 === 'string') {
    var inductionVariable = indices.v_1;
    var last_0 = indices.w_1;
    var step = indices.x_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = strings.g();
          while (_iterator__ex2g4s.h()) {
            var element = _iterator__ex2g4s.i();
            if (regionMatches(element, 0, _this__u8e3s4, index_0, element.length, ignoreCase)) {
              tmp$ret$0 = element;
              break $l$block;
            }
          }
          tmp$ret$0 = null;
        }
        var matchingString = tmp$ret$0;
        if (!(matchingString == null))
          return to(index_0, matchingString);
      }
       while (!(index_0 === last_0));
  } else {
    var inductionVariable_0 = indices.v_1;
    var last_1 = indices.w_1;
    var step_0 = indices.x_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_1 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        var tmp$ret$2;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_0 = strings.g();
          while (_iterator__ex2g4s_0.h()) {
            var element_0 = _iterator__ex2g4s_0.i();
            if (regionMatchesImpl(element_0, 0, _this__u8e3s4, index_1, element_0.length, ignoreCase)) {
              tmp$ret$2 = element_0;
              break $l$block_0;
            }
          }
          tmp$ret$2 = null;
        }
        var matchingString_0 = tmp$ret$2;
        if (!(matchingString_0 == null))
          return to(index_1, matchingString_0);
      }
       while (!(index_1 === last_1));
  }
  return null;
}
function indexOf_4(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
  last = last === VOID ? false : last;
  var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_5(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
  var tmp;
  if (typeof _this__u8e3s4 === 'string') {
    tmp = typeof other === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var inductionVariable = indices.v_1;
    var last_0 = indices.w_1;
    var step = indices.x_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
          return index;
      }
       while (!(index === last_0));
  } else {
    var inductionVariable_0 = indices.v_1;
    var last_1 = indices.w_1;
    var step_0 = indices.x_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
          return index_0;
      }
       while (!(index_0 === last_1));
  }
  return -1;
}
function lastIndexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? get_lastIndex_5(_this__u8e3s4) : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_4(_this__u8e3s4, string, startIndex, 0, ignoreCase, true);
  } else {
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.lastIndexOf(string, startIndex);
  }
  return tmp;
}
function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
    return false;
  }
  var inductionVariable = 0;
  if (inductionVariable < length)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
        return false;
    }
     while (inductionVariable < length);
  return true;
}
function endsWith(_this__u8e3s4, char, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return charSequenceLength(_this__u8e3s4) > 0 && equals_0(charSequenceGet(_this__u8e3s4, get_lastIndex_5(_this__u8e3s4)), char, ignoreCase);
}
function lineSequence$$inlined$Sequence$1($this_lineSequence) {
  this.ga_1 = $this_lineSequence;
}
protoOf(lineSequence$$inlined$Sequence$1).g = function () {
  return new LinesIterator(this.ga_1);
};
function rangesDelimitedBy$lambda($delimitersList, $ignoreCase) {
  return function ($this$DelimitedRangesSequence, currentIndex) {
    var tmp0_safe_receiver = findAnyOf($this$DelimitedRangesSequence, $delimitersList, currentIndex, $ignoreCase, false);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = to(tmp0_safe_receiver.e8_1, tmp0_safe_receiver.f8_1.length);
    }
    return tmp;
  };
}
function UnsafeLazyImpl(initializer) {
  this.ha_1 = initializer;
  this.ia_1 = UNINITIALIZED_VALUE_instance;
}
protoOf(UnsafeLazyImpl).p1 = function () {
  if (this.ia_1 === UNINITIALIZED_VALUE_instance) {
    this.ia_1 = ensureNotNull(this.ha_1)();
    this.ha_1 = null;
  }
  return this.ia_1;
};
protoOf(UnsafeLazyImpl).ja = function () {
  return !(this.ia_1 === UNINITIALIZED_VALUE_instance);
};
protoOf(UnsafeLazyImpl).toString = function () {
  return this.ja() ? toString_0(this.p1()) : 'Lazy value not initialized yet.';
};
function UNINITIALIZED_VALUE() {
}
var UNINITIALIZED_VALUE_instance;
function UNINITIALIZED_VALUE_getInstance() {
  return UNINITIALIZED_VALUE_instance;
}
function Pair(first, second) {
  this.e8_1 = first;
  this.f8_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.e8_1) + ', ' + toString_0(this.f8_1) + ')';
};
protoOf(Pair).y7 = function () {
  return this.e8_1;
};
protoOf(Pair).z7 = function () {
  return this.f8_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.e8_1 == null ? 0 : hashCode_0(this.e8_1);
  result = imul_0(result, 31) + (this.f8_1 == null ? 0 : hashCode_0(this.f8_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  if (!equals(this.e8_1, other.e8_1))
    return false;
  if (!equals(this.f8_1, other.f8_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
function Triple(first, second, third) {
  this.ka_1 = first;
  this.la_1 = second;
  this.ma_1 = third;
}
protoOf(Triple).toString = function () {
  return '(' + toString_0(this.ka_1) + ', ' + toString_0(this.la_1) + ', ' + toString_0(this.ma_1) + ')';
};
protoOf(Triple).y7 = function () {
  return this.ka_1;
};
protoOf(Triple).z7 = function () {
  return this.la_1;
};
protoOf(Triple).na = function () {
  return this.ma_1;
};
protoOf(Triple).hashCode = function () {
  var result = this.ka_1 == null ? 0 : hashCode_0(this.ka_1);
  result = imul_0(result, 31) + (this.la_1 == null ? 0 : hashCode_0(this.la_1)) | 0;
  result = imul_0(result, 31) + (this.ma_1 == null ? 0 : hashCode_0(this.ma_1)) | 0;
  return result;
};
protoOf(Triple).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Triple))
    return false;
  if (!equals(this.ka_1, other.ka_1))
    return false;
  if (!equals(this.la_1, other.la_1))
    return false;
  if (!equals(this.ma_1, other.ma_1))
    return false;
  return true;
};
function _UShort___init__impl__jigrne(data) {
  return data;
}
function _UShort___get_data__impl__g0245($this) {
  return $this;
}
function cosine(angle) {
  return sine(angle + 256 | 0);
}
function sine(angle) {
  // Inline function 'kotlin.mod' call
  var r = angle % 1024 | 0;
  var a = r + (1024 & ((r ^ 1024) & (r | (-r | 0))) >> 31) | 0;
  var x = a % 512 | 0;
  var hump = imul_0(x, 512 - x | 0);
  var s = imul_0(16, hump) / ((1310720 - imul_0(4, hump) | 0) / 1024 | 0) | 0;
  return a < 512 ? s : -s | 0;
}
function angleOf(dx, dy) {
  var low = dy > 0 || (dy === 0 && dx > 0) ? 0 : 512;
  var width = 512;
  while (width > 1) {
    width = width / 2 | 0;
    var middle = low + width | 0;
    if ((imul_0(cosine(middle), dy) - imul_0(sine(middle), dx) | 0) >= 0)
      low = middle;
  }
  return low;
}
function turnBetween(from, to) {
  // Inline function 'kotlin.mod' call
  var r = ((to - from | 0) + 512 | 0) % 1024 | 0;
  return (r + (1024 & ((r ^ 1024) & (r | (-r | 0))) >> 31) | 0) - 512 | 0;
}
function BitWriter() {
  var tmp = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp.oa_1 = ArrayList_init_$Create$();
}
protoOf(BitWriter).k = function () {
  return this.oa_1.k();
};
protoOf(BitWriter).pa = function (value, width) {
  var inductionVariable = width - 1 | 0;
  if (0 <= inductionVariable)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      var tmp0 = this.oa_1;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = (value >> i & 1) === 1;
      tmp0.f(element);
    }
     while (0 <= inductionVariable);
};
protoOf(BitWriter).qa = function () {
  var tmp = 0;
  var tmp_0 = (this.oa_1.k() + 7 | 0) / 8 | 0;
  var tmp_1 = new Int8Array(tmp_0);
  while (tmp < tmp_0) {
    var tmp_2 = tmp;
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 0;
    var progression = numberRangeToNumber(0, 7);
    var inductionVariable = progression.v_1;
    var last = progression.w_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0 = accumulator;
        var i = element;
        var tmp_3 = imul_0(tmp0, 2);
        var tmp_4;
        var tmp0_0 = this.oa_1;
        // Inline function 'kotlin.collections.getOrElse' call
        var index = imul_0(tmp_2, 8) + i | 0;
        var tmp_5;
        if (0 <= index ? index < tmp0_0.k() : false) {
          tmp_5 = tmp0_0.j(index);
        } else {
          tmp_5 = false;
        }
        if (tmp_5) {
          tmp_4 = 1;
        } else {
          tmp_4 = 0;
        }
        accumulator = tmp_3 + tmp_4 | 0;
      }
       while (!(element === last));
    var tmp$ret$1 = accumulator;
    tmp_1[tmp_2] = toByte(tmp$ret$1);
    tmp = tmp + 1 | 0;
  }
  return tmp_1;
};
function BitReader(bytes) {
  this.ra_1 = bytes;
  this.sa_1 = 0;
}
protoOf(BitReader).ta = function (width) {
  // Inline function 'kotlin.require' call
  if (!((this.sa_1 + width | 0) <= imul_0(this.ra_1.length, 8))) {
    var message = 'ran out of bits';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var value = 0;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < width)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      value = imul_0(value, 2) + (this.ra_1[this.sa_1 / 8 | 0] >> (7 - (this.sa_1 % 8 | 0) | 0) & 1) | 0;
      this.sa_1 = this.sa_1 + 1 | 0;
    }
     while (inductionVariable < width);
  return value;
};
function Crews() {
  Crews_instance = this;
  this.ua_1 = split('Amber Brave Breezy Bright Bubbly Candy Cheeky Clever Copper Cosmic Cozy Crimson Curious Dandy Daring Dizzy Drifting Electric Fearless Fizzy Flying Funky Gentle Giddy Golden Happy Hasty Humble Indigo Jolly Jumping Lucky Marble Mellow Merry Mighty Minty Neon Nimble Paper Peppy Plucky Polar Quick Quiet Rapid Royal Rusty Salty Silver Sleepy Sneaky Snowy Solar Speedy Spicy Sunny Swift Tiny Velvet Wandering Whistling Wild Zesty', [' ']);
  this.va_1 = split('Acorns Badgers Bakers Beetles Biscuits Bumblebees Cactuses Comets Cranes Crickets Dolphins Donuts Dragons Dumplings Falcons Ferrets Foxes Geckos Giraffes Gliders Hedgehogs Herons Jellyfish Kites Koalas Lemons Lighthouses Lynxes Magpies Mangoes Marmots Meteors Moths Narwhals Noodles Olives Otters Pandas Pancakes Parrots Pebbles Penguins Pickles Pigeons Pirates Puffins Rabbits Raccoons Radishes Rockets Sailors Seahorses Sparrows Squirrels Starlings Teapots Toucans Trumpets Turnips Turtles Waffles Walruses Wizards Zebras', [' ']);
  this.wa_1 = imul_0(this.ua_1.k(), this.va_1.k());
}
protoOf(Crews).xa = function (crew) {
  return this.ua_1.j(crew % this.ua_1.k() | 0) + ' ' + this.va_1.j((crew / this.ua_1.k() | 0) % this.va_1.k() | 0);
};
var Crews_instance;
function Crews_getInstance() {
  if (Crews_instance == null)
    new Crews();
  return Crews_instance;
}
function Watch(sweep, period) {
  sweep = sweep === VOID ? 128 : sweep;
  period = period === VOID ? 240 : period;
  this.ya_1 = sweep;
  this.za_1 = period;
}
protoOf(Watch).toString = function () {
  return 'Watch(sweep=' + this.ya_1 + ', period=' + this.za_1 + ')';
};
protoOf(Watch).hashCode = function () {
  var result = this.ya_1;
  result = imul_0(result, 31) + this.za_1 | 0;
  return result;
};
protoOf(Watch).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Watch))
    return false;
  if (!(this.ya_1 === other.ya_1))
    return false;
  if (!(this.za_1 === other.za_1))
    return false;
  return true;
};
function find($this, test) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = get_indices_1($this.fb_1);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var inductionVariable = tmp0.v_1;
  var last = tmp0.w_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = element;
      if (test(new Char($this.fb_1[it]))) {
        destination.f(element);
      }
    }
     while (!(element === last));
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s = destination.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$5 = Companion_instance_11.kb(item % $this.db_1 | 0, item / $this.db_1 | 0);
    destination_0.f(tmp$ret$5);
  }
  return destination_0;
}
function GameMap$lights$lambda(it) {
  return equals(it, new Char(_Char___init__impl__6a9atx(42)));
}
function GameMap$starts$lambda($r) {
  return function (it) {
    return equals(it, new Char(Char__plus_impl_qi7pgj(_Char___init__impl__6a9atx(49), $r)));
  };
}
function GameMap$lambda($c) {
  return function (it) {
    return equals(it, new Char($c));
  };
}
function GameMap$lambda_0($c) {
  return function (it) {
    return equals(it, new Char(uppercaseChar($c)));
  };
}
function GameMap(name, rows, watch) {
  watch = watch === VOID ? new Watch() : watch;
  this.ab_1 = name;
  this.bb_1 = rows;
  this.cb_1 = watch;
  var tmp = this;
  // Inline function 'kotlin.collections.maxOf' call
  var iterator = this.bb_1.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var maxValue = iterator.i().length;
  while (iterator.h()) {
    var v = iterator.i().length;
    if (compareTo(maxValue, v) < 0) {
      maxValue = v;
    }
  }
  tmp.db_1 = maxValue;
  this.eb_1 = this.bb_1.k();
  var tmp_0 = this;
  var tmp_1 = 0;
  var tmp_2 = imul_0(this.db_1, this.eb_1);
  var tmp_3 = charArray(tmp_2);
  while (tmp_1 < tmp_2) {
    var tmp_4 = tmp_1;
    var tmp0 = this.bb_1.j(tmp_4 / this.db_1 | 0);
    // Inline function 'kotlin.text.getOrElse' call
    var index = tmp_4 % this.db_1 | 0;
    var tmp_5;
    if (0 <= index ? index <= (charSequenceLength(tmp0) - 1 | 0) : false) {
      tmp_5 = charSequenceGet(tmp0, index);
    } else {
      tmp_5 = _Char___init__impl__6a9atx(32);
    }
    tmp_3[tmp_4] = tmp_5;
    tmp_1 = tmp_1 + 1 | 0;
  }
  tmp_0.fb_1 = tmp_3;
  var tmp_6 = this;
  tmp_6.gb_1 = find(this, GameMap$lights$lambda);
  var tmp_7 = this;
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0_0 = get_indices_3(get_entries());
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var inductionVariable = tmp0_0.v_1;
  var last = tmp0_0.w_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var r = element;
      var tmp0_safe_receiver = singleOrNull(find(this, GameMap$starts$lambda(r)));
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.f(tmp0_safe_receiver);
      }
    }
     while (!(element === last));
  tmp_7.hb_1 = destination;
  var tmp_8 = this;
  // Inline function 'kotlin.collections.buildList' call
  // Inline function 'kotlin.collections.buildListInternal' call
  // Inline function 'kotlin.apply' call
  var this_0 = ArrayList_init_$Create$();
  var inductionVariable_0 = 0;
  var last_0 = this.eb_1;
  if (inductionVariable_0 < last_0)
    do {
      var row = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var inductionVariable_1 = 0;
      var last_1 = this.db_1;
      if (inductionVariable_1 < last_1)
        $l$loop: do {
          var col = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var way = indexOf_2('> v < ^ ', this.lb(col, row));
          if (way < 0 || this.lb(col, row) === _Char___init__impl__6a9atx(32))
            continue $l$loop;
          this_0.f(new Lookout(Companion_instance_11.kb(col, row), imul_0(way, 1024) / 8 | 0, this.cb_1.ya_1, this.cb_1.za_1, imul_0(this_0.k(), this.cb_1.za_1) / 3 | 0));
        }
         while (inductionVariable_1 < last_1);
    }
     while (inductionVariable_0 < last_0);
  tmp_8.ib_1 = this_0.x3();
  var tmp_9 = this;
  // Inline function 'kotlin.collections.count' call
  var count = 0;
  var indexedObject = this.fb_1;
  var inductionVariable_2 = 0;
  var last_2 = indexedObject.length;
  while (inductionVariable_2 < last_2) {
    var element_0 = indexedObject[inductionVariable_2];
    inductionVariable_2 = inductionVariable_2 + 1 | 0;
    if (_Char___init__impl__6a9atx(97) <= element_0 ? element_0 <= _Char___init__impl__6a9atx(100) : false) {
      count = count + 1 | 0;
    }
  }
  tmp_9.jb_1 = count;
  var inductionVariable_3 = _Char___init__impl__6a9atx(97);
  if (inductionVariable_3 <= _Char___init__impl__6a9atx(100))
    do {
      var c = inductionVariable_3;
      inductionVariable_3 = Char__plus_impl_qi7pgj(inductionVariable_3, 1);
      var tmp_10 = find(this, GameMap$lambda(c)).l();
      // Inline function 'kotlin.require' call
      if (!(tmp_10 === find(this, GameMap$lambda_0(c)).l())) {
        var message = this.ab_1 + ': plate ' + toString(c) + ' and its gate';
        throw IllegalArgumentException_init_$Create$_0(toString_1(message));
      }
    }
     while (inductionVariable_3 <= _Char___init__impl__6a9atx(100));
}
protoOf(GameMap).lb = function (col, row) {
  return (0 <= col ? col < this.db_1 : false) && (0 <= row ? row < this.eb_1 : false) ? this.fb_1[imul_0(row, this.db_1) + col | 0] : _Char___init__impl__6a9atx(32);
};
protoOf(GameMap).mb = function (col, row) {
  // Inline function 'kotlin.let' call
  var it = this.lb(col, row);
  return it === _Char___init__impl__6a9atx(35) || contains_0('<>^v', it);
};
protoOf(GameMap).nb = function (col, row) {
  return this.lb(col, row) === _Char___init__impl__6a9atx(32);
};
protoOf(GameMap).ob = function (col, row) {
  // Inline function 'kotlin.let' call
  var it = this.lb(col, row);
  return (_Char___init__impl__6a9atx(65) <= it ? it <= _Char___init__impl__6a9atx(68) : false) ? Char__minus_impl_a2frrh(it, _Char___init__impl__6a9atx(65)) : -1;
};
protoOf(GameMap).pb = function (col, row) {
  // Inline function 'kotlin.let' call
  var it = this.lb(col, row);
  return (_Char___init__impl__6a9atx(97) <= it ? it <= _Char___init__impl__6a9atx(100) : false) ? Char__minus_impl_a2frrh(it, _Char___init__impl__6a9atx(97)) : -1;
};
function Companion_11() {
}
protoOf(Companion_11).kb = function (col, row) {
  return new Spot(imul_0(col, 1024) + 512 | 0, imul_0(row, 1024) + 512 | 0);
};
var Companion_instance_11;
function Companion_getInstance_11() {
  return Companion_instance_11;
}
function Spot(x, y) {
  this.qb_1 = x;
  this.rb_1 = y;
}
protoOf(Spot).sb = function () {
  return this.qb_1 / 1024 | 0;
};
protoOf(Spot).tb = function () {
  return this.rb_1 / 1024 | 0;
};
protoOf(Spot).toString = function () {
  return 'Spot(x=' + this.qb_1 + ', y=' + this.rb_1 + ')';
};
protoOf(Spot).hashCode = function () {
  var result = this.qb_1;
  result = imul_0(result, 31) + this.rb_1 | 0;
  return result;
};
protoOf(Spot).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Spot))
    return false;
  if (!(this.qb_1 === other.qb_1))
    return false;
  if (!(this.rb_1 === other.rb_1))
    return false;
  return true;
};
function Lookout(at, facing, sweep, period, phase) {
  this.ub_1 = at;
  this.vb_1 = facing;
  this.wb_1 = sweep;
  this.xb_1 = period;
  this.yb_1 = phase;
}
protoOf(Lookout).toString = function () {
  return 'Lookout(at=' + this.ub_1.toString() + ', facing=' + this.vb_1 + ', sweep=' + this.wb_1 + ', period=' + this.xb_1 + ', phase=' + this.yb_1 + ')';
};
protoOf(Lookout).hashCode = function () {
  var result = this.ub_1.hashCode();
  result = imul_0(result, 31) + this.vb_1 | 0;
  result = imul_0(result, 31) + this.wb_1 | 0;
  result = imul_0(result, 31) + this.xb_1 | 0;
  result = imul_0(result, 31) + this.yb_1 | 0;
  return result;
};
protoOf(Lookout).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Lookout))
    return false;
  if (!this.ub_1.equals(other.ub_1))
    return false;
  if (!(this.vb_1 === other.vb_1))
    return false;
  if (!(this.wb_1 === other.wb_1))
    return false;
  if (!(this.xb_1 === other.xb_1))
    return false;
  if (!(this.yb_1 === other.yb_1))
    return false;
  return true;
};
function get_MAPS() {
  _init_properties_Maps_kt__u3zu4p();
  return MAPS;
}
var MAPS;
var properties_initialized_Maps_kt_gugv9j;
function _init_properties_Maps_kt__u3zu4p() {
  if (!properties_initialized_Maps_kt_gugv9j) {
    properties_initialized_Maps_kt_gugv9j = true;
    MAPS = listOf_0([new GameMap('First Light', listOf_0(['........  ..........', '.1......  ...*....*.', '......*.A...........', '...a....  ..........', '.2...*..  ..........', '........            ', '.3.*....  ..........', '........  ..*....*.<', '.4......  ...##.....', '....*...  ..........', '.5....*.  ..........'])), new GameMap('The Catwalk', listOf_0(['...*.....    *.     ', '.1.......           ', '......  ....        ', '.2.*..  ..*.        ', '......  ....        ', '.3....  ....A.*.*..<', '......  ....        ', '.4.*..  ....        ', 'a.....  *..<        ', '.5.*....            ', '........            ']), new Watch(40)), new GameMap('Laundry Day', listOf_0(['......   .......    ', '.1..*.   ..*..*.    ', '......   .......    ', '.2..a.  AAA         ', '......  .*.   ......', '.3....  ...   .*....', '...*..        ......', '.4....  ............', '......  .*...##....<', '.5.*..  ............', '......  ....  ...*..'])), new GameMap('Owl Street', listOf_0(['........   .........', '.1.*....   *......*.', '........   .........', '.2......   .........', '...a....   .#######.', '.3......   A...*..*<', '........   .#######.', '.4......   .........', '......*.   .........', '.5.*....   *......*.', '........   .........']), new Watch(40)), new GameMap('The Keep', listOf_0(['......   .....*.....', '.1.*..   ..#######..', '......A......*...*<.', '.2....   ..#######..', '...a..   ...........', '.3..*.   ...........', '...b..   ..#######..', '.4....B......*...*<.', '......   ..#######..', '.5.*..   ...........', '......   .....*.....']), new Watch(40)), new GameMap('Stepping Stones', listOf_0(['....    *.     .....', '.1.*           ..*..', '.......    ..    ...', '.2.....    .*    ...', '......           AAA', '.3.*..        ......', '......        .....<', '.4...a        ......', '......   ...  ..*...', '.5.*..   .*.   .....', '......   ...   ...*.'])), new GameMap('Two Bells', listOf_0(['.....b    ..........', '.1....    ...*....*.', '......    ..........', '.2....B.....*....*..', '......    ..........', '.3....    #######A##', '......    ..........', '.4....    .*.##.*..<', '......    ..........', '.5....    ...*....*.', 'a.....    .....*....'])), new GameMap('Long Way Round', listOf_0(['.....  .............', '.1.*.  .*...#....*..', '.2...  .....#.......', '...*.     .*........', '###A##      ####A###', '.3...      .........', '.....    ...*.....*.', '.4..#    ........v..', '....#               ', '.5..*...a.  ...*....', '.........>  ........'])), new GameMap('Cloud Nine', listOf_0(['.....   ....A*..*..<', '.1.*.   ...         ', '.....   ...         ', '.2...   .*.         ', '...a.   ..          ', '.3...   ..    .*    ', '.....   ..          ', '.4.*.   ......      ', '.....   ....        ', '.5...   ...         ', '>...b   .*.B...*.*.<']), new Watch(40))]);
  }
}
var static_init_called;
function static_init() {
  if (static_init_called)
    return Unit_instance;
  static_init_called = true;
  Kind_RESCUE_instance = new Kind('RESCUE', 0);
  Kind_HELP_instance = new Kind('HELP', 1);
  Kind_LAST_instance = new Kind('LAST', 2);
}
var Kind_RESCUE_instance;
var Kind_HELP_instance;
var Kind_LAST_instance;
function last_3($this, end) {
  var i = indexOf_0(end.ec_1, end.oc());
  return at($this, Kind_LAST_getInstance(), end, i, end.fc_1[i], emptyList());
}
function at($this, kind, end, lantern, who, helped) {
  // Inline function 'kotlin.let' call
  var it = end.zb_1.gb_1.j(lantern);
  return new Moment(kind, who, helped, end.ec_1[lantern], it.qb_1, it.rb_1, end.pc(), lantern);
}
function rescue($this, map, tracks, end) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_indices_3(tracks);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v_1;
  var last = this_0.w_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = item;
      var tmp$ret$2 = it === get_lastIndex_4(tracks) ? end : Companion_instance_16.xc(map, take(tracks, it + 1 | 0));
      destination.f(tmp$ret$2);
    }
     while (!(item === last));
  var after = destination;
  var _iterator__ex2g4s = reversed(drop(get_indices_3(tracks), 1)).g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var who = _iterator__ex2g4s.i();
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = after.j(who - 1 | 0).dc_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      if (element.rd() && !after.j(who).dc_1.j(element.yc_1).rd() && !end.dc_1.j(element.yc_1).rd()) {
        destination_0.f(element);
      }
    }
    var saved = destination_0;
    var tmp$ret$6;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = saved.g();
      if (!iterator.h()) {
        tmp$ret$6 = null;
        break $l$block_0;
      }
      var minElem = iterator.i();
      if (!iterator.h()) {
        tmp$ret$6 = minElem;
        break $l$block_0;
      }
      var minValue = minElem.jd_1;
      do {
        var e = iterator.i();
        var v = e.jd_1;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.h());
      tmp$ret$6 = minElem;
    }
    var tmp0_elvis_lhs = tmp$ret$6;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      continue $l$loop;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var first = tmp;
    // Inline function 'kotlin.also' call
    var this_1 = new World(map, tracks);
    while (this_1.cc_1 <= first.jd_1)
      this_1.sd();
    var then = this_1.dc_1.j(first.yc_1);
    var tmp_0 = Kind_RESCUE_getInstance();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(saved, 10));
    var _iterator__ex2g4s_1 = saved.g();
    while (_iterator__ex2g4s_1.h()) {
      var item_0 = _iterator__ex2g4s_1.i();
      var tmp$ret$13 = item_0.yc_1;
      destination_1.f(tmp$ret$13);
    }
    return new Moment(tmp_0, who, destination_1, first.jd_1, then.zc_1, then.ad_1, end.pc(), VOID, end.pc() === 9 && end.oc() <= first.jd_1);
  }
  return null;
}
function help($this, map, tracks, end) {
  var promises = Companion_instance_16.td(map, tracks);
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = get_indices_3(tracks);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var inductionVariable = tmp0.v_1;
  var last = tmp0.w_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var who = element;
      // Inline function 'kotlin.collections.mapIndexed' call
      // Inline function 'kotlin.collections.mapIndexedTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(tracks, 10));
      var index = 0;
      var _iterator__ex2g4s = tracks.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        var tmp$ret$7 = checkIndexOverflow(_unary__edvuaz) === who ? item.wd() : item;
        destination_0.f(tmp$ret$7);
      }
      // Inline function 'kotlin.also' call
      var this_0 = new World(map, destination_0, promises);
      while (!this_0.xd())
        this_0.sd();
      var without = this_0;
      // Inline function 'kotlin.collections.filter' call
      var tmp0_0 = get_indices_3(map.gb_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination_1 = ArrayList_init_$Create$();
      var inductionVariable_0 = tmp0_0.v_1;
      var last_0 = tmp0_0.w_1;
      if (inductionVariable_0 <= last_0)
        do {
          var element_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var it = element_0;
          if (end.ec_1[it] >= 0 && !(end.fc_1[it] === who) && without.ec_1[it] < 0) {
            destination_1.f(element_0);
          }
        }
         while (!(element_0 === last_0));
      var dark = destination_1;
      var tmp;
      if (dark.l()) {
        tmp = null;
      } else {
        var tmp_0 = dark.k();
        var tmp_1 = Companion_instance_12;
        var tmp_2 = Kind_HELP_getInstance();
        var tmp$ret$13;
        $l$block: {
          // Inline function 'kotlin.collections.maxBy' call
          var iterator = dark.g();
          if (!iterator.h())
            throw NoSuchElementException_init_$Create$();
          var maxElem = iterator.i();
          if (!iterator.h()) {
            tmp$ret$13 = maxElem;
            break $l$block;
          }
          var it_0 = maxElem;
          var maxValue = end.ec_1[it_0];
          do {
            var e = iterator.i();
            var v = end.ec_1[e];
            if (compareTo(maxValue, v) < 0) {
              maxElem = e;
              maxValue = v;
            }
          }
           while (iterator.h());
          tmp$ret$13 = maxElem;
        }
        var tmp_3 = tmp$ret$13;
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(dark, 10));
        var _iterator__ex2g4s_0 = dark.g();
        while (_iterator__ex2g4s_0.h()) {
          var item_0 = _iterator__ex2g4s_0.i();
          var tmp$ret$18 = end.fc_1[item_0];
          destination_2.f(tmp$ret$18);
        }
        tmp = to(tmp_0, at(tmp_1, tmp_2, end, tmp_3, who, sorted(distinct(destination_2))));
      }
      var tmp0_safe_receiver = tmp;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.f(tmp0_safe_receiver);
      }
    }
     while (!(element === last));
  var tmp$ret$21;
  $l$block_1: {
    // Inline function 'kotlin.collections.maxByOrNull' call
    var iterator_0 = destination.g();
    if (!iterator_0.h()) {
      tmp$ret$21 = null;
      break $l$block_1;
    }
    var maxElem_0 = iterator_0.i();
    if (!iterator_0.h()) {
      tmp$ret$21 = maxElem_0;
      break $l$block_1;
    }
    var maxValue_0 = maxElem_0.e8_1;
    do {
      var e_0 = iterator_0.i();
      var v_0 = e_0.e8_1;
      if (compareTo(maxValue_0, v_0) < 0) {
        maxElem_0 = e_0;
        maxValue_0 = v_0;
      }
    }
     while (iterator_0.h());
    tmp$ret$21 = maxElem_0;
  }
  var tmp0_safe_receiver_0 = tmp$ret$21;
  return tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.f8_1;
}
function Kind(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Companion_12() {
}
protoOf(Companion_12).yd = function (map, tracks) {
  var end = Companion_instance_16.xc(map, tracks);
  return end.pc() === 0 ? emptyList() : listOfNotNull_0([rescue(this, map, tracks, end), help(this, map, tracks, end), last_3(this, end)]);
};
var Companion_instance_12;
function Companion_getInstance_12() {
  return Companion_instance_12;
}
function Kind_RESCUE_getInstance() {
  static_init();
  return Kind_RESCUE_instance;
}
function Kind_HELP_getInstance() {
  static_init();
  return Kind_HELP_instance;
}
function Kind_LAST_getInstance() {
  static_init();
  return Kind_LAST_instance;
}
function Moment(kind, who, helped, tick, x, y, lit, lantern, lullaby) {
  lantern = lantern === VOID ? -1 : lantern;
  lullaby = lullaby === VOID ? false : lullaby;
  this.zd_1 = kind;
  this.ae_1 = who;
  this.be_1 = helped;
  this.ce_1 = tick;
  this.de_1 = x;
  this.ee_1 = y;
  this.fe_1 = lit;
  this.ge_1 = lantern;
  this.he_1 = lullaby;
}
function get_PROOFS() {
  _init_properties_Proofs_kt__xct4lr();
  return PROOFS;
}
var PROOFS;
var properties_initialized_Proofs_kt_nqn8tr;
function _init_properties_Proofs_kt__xct4lr() {
  if (!properties_initialized_Proofs_kt_nqn8tr) {
    properties_initialized_Proofs_kt_nqn8tr = true;
    PROOFS = listOf_0([':H2200O6KC-1EUKZHKESVB$UJYFKI206ABSVYXQOSS*MKLYXHKBH:G$L0MS:/A09PLQB47BT*MK-FVY2CA1GR6:I7HH$3FBBDWNL$08*ER10B6HPDILA1QM8HLJ3OTVB3XIZFN2PN8UJQN5KD211ETKXEN8CU56', 'CI2200E94TPJ3:1KSMQGVL9AXSF29P8LHMCCG-3S46G00W80ZVUETT7BYM-AD$Q-F7830091W00$81DATA4KT$P5131P08T3KL14C9J$XFMTVFUTI8/A02/DOMJX420BTUMO/I0-A4210:PP68H*328WSP9XPOVAXE*S-QH7FZJ3F9APPNJO-31XSF/OO6M0VPEK00/EW', 'SI2600JEIFB1QB4OTKHKJS1EETTJ:Y1CHGCCPV3LQ2C3AQ*07-T$STNBYB/9XP-M/4K3KNZ166K$36ZYVXC7F01T1QDY1:Y11F8C5Y:0KL4-NAZXL8C33046602O-5Z/V40KMW9F5AOH7MT8IW33:1*FL6HK95YN1CI60X210J25/LHFVFWSQY9587PBI133*MJZ1A6MKOYX-0K4HOKTV', '3J2600BMK170LC0$TK:MTM$J7BYB/9XP-M/42AK-328RST21RPT0203$4KH7CN8EW3LZ1-FLJHK99UU8AM3F:U9A600I2LA1*H2N10/O0DATX078*E71K4J7Q23DK2I69FUK3QLAOJ-70T8HKH7KS3EW3LZ1NAKJ$XEMT8BYDPPU40:A48M19RS500LW5JR29M7M/4TV33SE9K4ANRZOWA51-*ZM7F0:HHWVH*QR42NCTJ/M95YBBA9BYYA0P5HH50:CIOMJZ4A1$0S7UE319/15P028MSZP40', 'JJ2600R6K3:1KFL7P0UY1L9A*FF-9T7A0:A1O9QE$LAIK99UU8AAXET8H8P7HDP60ALJO$ST$VE4/9RK1O29$DI432WSS:52E75M4RO/0V40IN2JC47PPF01IZTI$JTC0/$9::EM/4DW3HS3P-4R-1JHKLPTRNYPU9JV0C2MC046WBXZQFLKP9X-0KDXE/FOXN0:IQAIRTULDLXPOVKCYB8IP10HN0TYF6A0XL8SPJ$X9G*EJ6FRG7YYF4SH9RSZ52PYX*I0O*GJ90XL8*23AT33:1CNMAIKR7U7NKCG6010V4B', 'ZJ2600R6K3:1*FLAIKS7U:XA6-YBKJV217CW4JD2L49YQP7O:Y97F53IHIZ9MT8-Z44S0FY1RD0E8A0V9BXEYBHSM2UQ8K:FJ:0YVNPPT8MJWUOOH7ON8*MJUB47BTCVLAB4$*J$KQ:PO*513L0SA1DK2OMJ450W0L:PKP229Q1XS355VKXKLJOU8A$VE4/9HE1W743HIA32USS6MKOYX3BAG:G/WTVG15DN-1A1QLC5YWCUZG5SW-74S:L10BT6MKEBXFA-VRYHF8EQ-HN0S2H*A0RC0HIOK0KFA-8PP-T0B3', 'AK2200M*JK5257KSC0I52:NKG1ZKEYOV7KCC$:3A66H$1Z8NIJK-VUD/J6-Y-JTBIHKDHA-3EP0TN7-VSE21DLXBBA54-RKT22I2AYD-I4M11RS*MKCZXA-AYM-5G11YCAR8HX6SWNU20*X1/20XM1K8I2AY8XI3:F0L492STULDLXPOVHXEYBH-55UY3EK2::1E$LUIOETT7-Y1MP8680XVH641SEV02/4P301M$5ZR2TY7EUE::3YC7T407MMNC0KB4CVTU*GRWR:R-E94O4K291IQSA*020URYJ$PEO40QG75VNVGIU$6-VSM11U306NVPBI353EW3LZ1FELF72GJUJIBHSF/OO:Y7KCCZ:3CI7WY1EUKJHK-6UU8AM3F:U9530/*44C1UE01C9Y8X:0K54-RKTI2I6Y-E94SB1UY10BT1$OM$J$VEB/96FH/OCZ:3EI7S$9782FSVCAAHCG655X-HBLOWQMV2', 'QK2200SHIHC6*E42DPNYUI3FLOOQ*1K007CIOSS*MK1YXI600I2K/4TI2CB1CM10799K306Y4CCB/9/F7Q/4H$3FY8B0P9/0ESV5UTHLZL6:JGDEGNC-1:/LWZMGJU$8AHHYS66200N:F$X1591GV0OX2V2G2155A:0W07OISNRDLXG9CVRYNF80S-CN8OMJU1AKHKSNTM$JNBYIVFA6HF9NIC6DU6BGLTP5BBAMVGY9P75I6XV8XI2:FB32H8OP9XUCUP2HI66Q/4EODDT33:1WSM:6UU8AY3F$*4XH663', '1L2200SHINF6C-1MC0BIKJYU9QGNF805:T59XL1EUKAIK9YUVJ0QB39M7GCCPV3J355:1CNMHQLU30W2CJ90-I8FN2KW1OKJKC0Q59K/4QPE0D7B56IH77X3ZG6*FLYQL:MT8$JWB3TF0MZ9/R8IC6UB4EUK*IOQ:2:EZ4XVQ942:FR425ET3LOY$J7P02M0RS7MZ97X3IW33:1S0L1P07TK7$JQ2H0O-Y-4QVI$DI4L4VSSM11OYX3BAW:GVPOCJ8U40RPKX42N5K$:0EG6Y70010GX717JAIRE21GAX-0K54-RKTJM:LX-:A4:L1EELL$09W7I3F3UJHM7W55Q2KQQJZXN782-VUBKJQFF25']);
  }
}
var static_init_called_0;
function static_init_0() {
  if (static_init_called_0)
    return Unit_instance;
  static_init_called_0 = true;
  Level_LOW_instance = new Level('LOW', 0, 1);
  Level_MEDIUM_instance = new Level('MEDIUM', 1, 0);
}
var Level_LOW_instance;
var Level_MEDIUM_instance;
function room($this, version) {
  var bits = imul_0(imul_0(16, version) + 128 | 0, version) + 64 | 0;
  if (version >= 2) {
    var count = (version / 7 | 0) + 2 | 0;
    bits = bits - (imul_0(imul_0(25, count) - 10 | 0, count) - 55 | 0) | 0;
    if (version >= 7)
      bits = bits - 36 | 0;
  }
  return bits;
}
function capacity($this, version, level) {
  return imul_0((room($this, version) / 8 | 0) - imul_0(getValue($this.ke_1, level)[version], getValue($this.le_1, level)[version]) | 0, 8);
}
function pack($this, text, version) {
  // Inline function 'kotlin.apply' call
  var this_0 = new BitWriter();
  var at = 0;
  while (at < text.length) {
    var dense = denseFrom(Companion_getInstance_13(), text, at);
    if (dense >= 16) {
      this_0.pa(2, 4);
      this_0.pa(dense, version < 10 ? 9 : version < 27 ? 11 : 13);
      var _iterator__ex2g4s = chunked(substring(text, at, at + dense | 0), 2).g();
      while (_iterator__ex2g4s.h()) {
        var pair = _iterator__ex2g4s.i();
        if (pair.length === 2) {
          this_0.pa(imul_0(indexOf_2('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:', charCodeAt(pair, 0)), 45) + indexOf_2('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:', charCodeAt(pair, 1)) | 0, 11);
        } else {
          this_0.pa(indexOf_2('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:', charCodeAt(pair, 0)), 6);
        }
      }
      at = at + dense | 0;
    } else {
      var end = at;
      while (end < text.length && denseFrom(Companion_getInstance_13(), text, end) < 16) {
        end = end + 1 | 0;
      }
      var bytes = encodeToByteArray(substring(text, at, end));
      this_0.pa(4, 4);
      this_0.pa(bytes.length, version < 10 ? 8 : 16);
      var inductionVariable = 0;
      var last = bytes.length;
      while (inductionVariable < last) {
        var b = bytes[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        this_0.pa(b & 255, 8);
      }
      at = end;
    }
  }
  return this_0;
}
function denseFrom($this, text, from) {
  var end = from;
  while (end < text.length && contains_0('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:', charCodeAt(text, end))) {
    end = end + 1 | 0;
  }
  return end - from | 0;
}
function times($this, x, y) {
  var z = 0;
  var inductionVariable = 7;
  if (0 <= inductionVariable)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      z = z << 1 ^ imul_0(z >>> 7 | 0, 285);
      z = z ^ imul_0((y >>> i | 0) & 1, x);
    }
     while (0 <= inductionVariable);
  return z;
}
function divisor($this, degree) {
  var result = new Int32Array(degree);
  result[degree - 1 | 0] = 1;
  var root = 1;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < degree)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last = result.length - 1 | 0;
      if (inductionVariable_0 <= last)
        do {
          var j = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          result[j] = times(Companion_getInstance_13(), result[j], root);
          if ((j + 1 | 0) < result.length) {
            result[j] = result[j] ^ result[j + 1 | 0];
          }
        }
         while (inductionVariable_0 <= last);
      root = times(Companion_getInstance_13(), root, 2);
    }
     while (inductionVariable < degree);
  return result;
}
function remainder($this, data, divisor) {
  var rest = new Int32Array(divisor.length);
  var inductionVariable = 0;
  var last = data.length;
  while (inductionVariable < last) {
    var b = data[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var factor = b & 255 ^ rest[0];
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = rest.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = rest;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, rest, 0, 1, endIndex);
    rest[get_lastIndex_1(rest)] = 0;
    var inductionVariable_0 = 0;
    var last_0 = rest.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        rest[i] = rest[i] ^ times($this, divisor[i], factor);
      }
       while (inductionVariable_0 <= last_0);
  }
  var tmp_0 = 0;
  var tmp_1 = rest.length;
  var tmp_2 = new Int8Array(tmp_1);
  while (tmp_0 < tmp_1) {
    var tmp_3 = tmp_0;
    tmp_2[tmp_3] = toByte(rest[tmp_3]);
    tmp_0 = tmp_0 + 1 | 0;
  }
  return tmp_2;
}
function Level(name, ordinal, sign) {
  Enum.call(this, name, ordinal);
  this.pe_1 = sign;
}
function set($this, x, y, on) {
  $this.te_1[y][x] = on;
  $this.ue_1[y][x] = true;
}
function drawFixed($this) {
  var inductionVariable = 0;
  var last = $this.se_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      set($this, 6, i, (i % 2 | 0) === 0);
      set($this, i, 6, (i % 2 | 0) === 0);
    }
     while (inductionVariable < last);
  var _iterator__ex2g4s = listOf_0([to(3, 3), to($this.se_1 - 4 | 0, 3), to(3, $this.se_1 - 4 | 0)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var cx = _destruct__k2r9zo.y7();
    var cy = _destruct__k2r9zo.z7();
    var inductionVariable_0 = -4;
    if (inductionVariable_0 <= 4)
      do {
        var dy = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = -4;
        if (inductionVariable_1 <= 4)
          do {
            var dx = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var tmp0 = abs_0(dx);
            // Inline function 'kotlin.comparisons.maxOf' call
            var b = abs_0(dy);
            var far = Math.max(tmp0, b);
            var tmp;
            var containsUpper = $this.se_1;
            var containsArg = cx + dx | 0;
            if (0 <= containsArg ? containsArg < containsUpper : false) {
              var containsUpper_0 = $this.se_1;
              var containsArg_0 = cy + dy | 0;
              tmp = 0 <= containsArg_0 ? containsArg_0 < containsUpper_0 : false;
            } else {
              tmp = false;
            }
            if (tmp) {
              set($this, cx + dx | 0, cy + dy | 0, !(far === 2) && !(far === 4));
            }
          }
           while (inductionVariable_1 <= 4);
      }
       while (inductionVariable_0 <= 4);
  }
  var centers = alignment($this);
  var iterator = centers.g();
  var index = 0;
  while (iterator.h()) {
    var i_0 = index;
    index = index + 1 | 0;
    var cx_0 = iterator.i();
    var iterator_0 = centers.g();
    var index_0 = 0;
    $l$loop: while (iterator_0.h()) {
      var j = index_0;
      index_0 = index_0 + 1 | 0;
      var cy_0 = iterator_0.i();
      var last_0 = get_lastIndex_4(centers);
      if (i_0 === 0 && j === 0 || (i_0 === 0 && j === last_0) || (i_0 === last_0 && j === 0))
        continue $l$loop;
      var inductionVariable_2 = -2;
      if (inductionVariable_2 <= 2)
        do {
          var dy_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var inductionVariable_3 = -2;
          if (inductionVariable_3 <= 2)
            do {
              var dx_0 = inductionVariable_3;
              inductionVariable_3 = inductionVariable_3 + 1 | 0;
              var tmp_0 = cx_0 + dx_0 | 0;
              var tmp_1 = cy_0 + dy_0 | 0;
              var tmp0_0 = abs_0(dx_0);
              // Inline function 'kotlin.comparisons.maxOf' call
              var b_0 = abs_0(dy_0);
              var tmp$ret$1 = Math.max(tmp0_0, b_0);
              set($this, tmp_0, tmp_1, !(tmp$ret$1 === 1));
            }
             while (inductionVariable_3 <= 2);
        }
         while (inductionVariable_2 <= 2);
    }
  }
  drawFormat($this, 0);
  if ($this.qe_1 >= 7) {
    var rest = $this.qe_1;
    // Inline function 'kotlin.repeat' call
    var inductionVariable_4 = 0;
    if (inductionVariable_4 < 12)
      do {
        var index_1 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        rest = rest << 1 ^ imul_0(rest >>> 11 | 0, 7973);
      }
       while (inductionVariable_4 < 12);
    var bits = $this.qe_1 << 12 | rest;
    var inductionVariable_5 = 0;
    if (inductionVariable_5 < 18)
      do {
        var i_1 = inductionVariable_5;
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        var on = !(((bits >>> i_1 | 0) & 1) === 0);
        set($this, ($this.se_1 - 11 | 0) + (i_1 % 3 | 0) | 0, i_1 / 3 | 0, on);
        set($this, i_1 / 3 | 0, ($this.se_1 - 11 | 0) + (i_1 % 3 | 0) | 0, on);
      }
       while (inductionVariable_5 < 18);
  }
}
function alignment($this) {
  if ($this.qe_1 === 1)
    return emptyList();
  var count = ($this.qe_1 / 7 | 0) + 2 | 0;
  var step = $this.qe_1 === 32 ? 26 : imul_0(((imul_0($this.qe_1, 4) + imul_0(count, 2) | 0) + 1 | 0) / (imul_0(count, 2) - 2 | 0) | 0, 2);
  var tmp = listOf(6);
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var size = count - 1 | 0;
  var list = ArrayList_init_$Create$_0(size);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < size)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$4 = ($this.se_1 - 7 | 0) - imul_0(index, step) | 0;
      list.f(tmp$ret$4);
    }
     while (inductionVariable < size);
  return plus_0(tmp, reversed(list));
}
function drawFormat($this, mask) {
  var data = $this.re_1.pe_1 << 3 | mask;
  var rest = data;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 10)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      rest = rest << 1 ^ imul_0(rest >>> 9 | 0, 1335);
    }
     while (inductionVariable < 10);
  var bits = (data << 10 | rest) ^ 21522;
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 5)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      set($this, 8, i, drawFormat$bit(bits, i));
    }
     while (inductionVariable_0 <= 5);
  set($this, 8, 7, drawFormat$bit(bits, 6));
  set($this, 8, 8, drawFormat$bit(bits, 7));
  set($this, 7, 8, drawFormat$bit(bits, 8));
  var inductionVariable_1 = 9;
  if (inductionVariable_1 <= 14)
    do {
      var i_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      set($this, 14 - i_0 | 0, 8, drawFormat$bit(bits, i_0));
    }
     while (inductionVariable_1 <= 14);
  var inductionVariable_2 = 0;
  if (inductionVariable_2 <= 7)
    do {
      var i_1 = inductionVariable_2;
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      set($this, ($this.se_1 - 1 | 0) - i_1 | 0, 8, drawFormat$bit(bits, i_1));
    }
     while (inductionVariable_2 <= 7);
  var inductionVariable_3 = 8;
  if (inductionVariable_3 <= 14)
    do {
      var i_2 = inductionVariable_3;
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      set($this, 8, ($this.se_1 - 15 | 0) + i_2 | 0, drawFormat$bit(bits, i_2));
    }
     while (inductionVariable_3 <= 14);
  set($this, 8, $this.se_1 - 8 | 0, true);
}
function drawData($this, bytes) {
  var i = 0;
  var right = $this.se_1 - 1 | 0;
  while (right >= 1) {
    if (right === 6)
      right = 5;
    var inductionVariable = 0;
    var last = $this.se_1;
    if (inductionVariable < last)
      do {
        var step = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 1)
          $l$loop: do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x = right - j | 0;
            var y = ((right + 1 | 0) & 2) === 0 ? ($this.se_1 - 1 | 0) - step | 0 : step;
            if ($this.ue_1[y][x] || i >= imul_0(bytes.length, 8))
              continue $l$loop;
            $this.te_1[y][x] = !(((bytes[i / 8 | 0] >>> (7 - (i % 8 | 0) | 0) | 0) & 1) === 0);
            i = i + 1 | 0;
          }
           while (inductionVariable_0 <= 1);
      }
       while (inductionVariable < last);
    right = right - 2 | 0;
  }
}
function mask($this, mask) {
  var inductionVariable = 0;
  var last = $this.se_1;
  if (inductionVariable < last)
    do {
      var y = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last_0 = $this.se_1;
      if (inductionVariable_0 < last_0)
        do {
          var x = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var flip = (mask === 0 ? (x + y | 0) % 2 | 0 : mask === 1 ? y % 2 | 0 : mask === 2 ? x % 3 | 0 : mask === 3 ? (x + y | 0) % 3 | 0 : mask === 4 ? ((x / 3 | 0) + (y / 2 | 0) | 0) % 2 | 0 : mask === 5 ? (imul_0(x, y) % 2 | 0) + (imul_0(x, y) % 3 | 0) | 0 : mask === 6 ? ((imul_0(x, y) % 2 | 0) + (imul_0(x, y) % 3 | 0) | 0) % 2 | 0 : (((x + y | 0) % 2 | 0) + (imul_0(x, y) % 3 | 0) | 0) % 2 | 0) === 0;
          if (flip && !$this.ue_1[y][x]) {
            $this.te_1[y][x] = !$this.te_1[y][x];
          }
        }
         while (inductionVariable_0 < last_0);
    }
     while (inductionVariable < last);
}
function penalty($this) {
  var sum = 0;
  var inductionVariable = 0;
  if (inductionVariable <= 1)
    do {
      var turn = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last = $this.se_1;
      if (inductionVariable_0 < last)
        do {
          var a = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var run = 0;
          var inductionVariable_1 = 0;
          var last_0 = $this.se_1;
          if (inductionVariable_1 < last_0)
            do {
              var b = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              run = b > 0 && penalty$cell(turn, $this, a, b) === penalty$cell(turn, $this, a, b - 1 | 0) ? run + 1 | 0 : 1;
              if (run === 5)
                sum = sum + 3 | 0;
              else if (run > 5) {
                sum = sum + 1 | 0;
              }
            }
             while (inductionVariable_1 < last_0);
          var inductionVariable_2 = 0;
          var last_1 = $this.se_1 - 7 | 0;
          if (inductionVariable_2 <= last_1)
            $l$loop: do {
              var b_0 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var tmp0 = get_indices_2(Companion_getInstance_13().je_1);
              var tmp$ret$0;
              $l$block_0: {
                // Inline function 'kotlin.collections.all' call
                var tmp;
                if (isInterface(tmp0, Collection)) {
                  tmp = tmp0.l();
                } else {
                  tmp = false;
                }
                if (tmp) {
                  tmp$ret$0 = true;
                  break $l$block_0;
                }
                var inductionVariable_3 = tmp0.v_1;
                var last_2 = tmp0.w_1;
                if (inductionVariable_3 <= last_2)
                  do {
                    var element = inductionVariable_3;
                    inductionVariable_3 = inductionVariable_3 + 1 | 0;
                    var it = element;
                    if (!(penalty$cell(turn, $this, a, b_0 + it | 0) === Companion_getInstance_13().je_1[it])) {
                      tmp$ret$0 = false;
                      break $l$block_0;
                    }
                  }
                   while (!(element === last_2));
                tmp$ret$0 = true;
              }
              if (!tmp$ret$0)
                continue $l$loop;
              if (penalty$light($this, turn, a, b_0 - 4 | 0) || penalty$light($this, turn, a, b_0 + 7 | 0))
                sum = sum + 40 | 0;
            }
             while (!(b_0 === last_1));
        }
         while (inductionVariable_0 < last);
    }
     while (inductionVariable <= 1);
  var inductionVariable_4 = 0;
  var last_3 = $this.se_1 - 1 | 0;
  if (inductionVariable_4 < last_3)
    do {
      var y = inductionVariable_4;
      inductionVariable_4 = inductionVariable_4 + 1 | 0;
      var inductionVariable_5 = 0;
      var last_4 = $this.se_1 - 1 | 0;
      if (inductionVariable_5 < last_4)
        do {
          var x = inductionVariable_5;
          inductionVariable_5 = inductionVariable_5 + 1 | 0;
          if ($this.te_1[y][x] === $this.te_1[y][x + 1 | 0] && $this.te_1[y][x] === $this.te_1[y + 1 | 0][x] && $this.te_1[y][x] === $this.te_1[y + 1 | 0][x + 1 | 0])
            sum = sum + 3 | 0;
        }
         while (inductionVariable_5 < last_4);
    }
     while (inductionVariable_4 < last_3);
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var indexedObject = $this.te_1;
  var inductionVariable_6 = 0;
  var last_5 = indexedObject.length;
  while (inductionVariable_6 < last_5) {
    var element_0 = indexedObject[inductionVariable_6];
    inductionVariable_6 = inductionVariable_6 + 1 | 0;
    var tmp_0 = sum_0;
    // Inline function 'kotlin.collections.count' call
    var count = 0;
    var inductionVariable_7 = 0;
    var last_6 = element_0.length;
    while (inductionVariable_7 < last_6) {
      var element_1 = element_0[inductionVariable_7];
      inductionVariable_7 = inductionVariable_7 + 1 | 0;
      if (element_1) {
        count = count + 1 | 0;
      }
    }
    sum_0 = tmp_0 + count | 0;
  }
  var tmp$ret$2 = sum_0;
  var share = imul_0(tmp$ret$2, 20) - imul_0(imul_0($this.se_1, $this.se_1), 10) | 0;
  return sum + imul_0(abs_0(share) / imul_0($this.se_1, $this.se_1) | 0, 10) | 0;
}
function withCorrection($this, data) {
  var blocks = getValue(Companion_getInstance_13().le_1, $this.re_1)[$this.qe_1];
  var check = getValue(Companion_getInstance_13().ke_1, $this.re_1)[$this.qe_1];
  var total = room(Companion_getInstance_13(), $this.qe_1) / 8 | 0;
  var short = (total / blocks | 0) - check | 0;
  var long = total % blocks | 0;
  var divisor_0 = divisor(Companion_getInstance_13(), check);
  var at = 0;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(blocks);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < blocks)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var length = short + (index >= (blocks - long | 0) ? 1 : 0) | 0;
      // Inline function 'kotlin.also' call
      var this_0 = copyOfRange(data, at, at + length | 0);
      at = at + length | 0;
      list.f(this_0);
    }
     while (inductionVariable < blocks);
  var parts = list;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(parts, 10));
  var _iterator__ex2g4s = parts.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$9 = remainder(Companion_getInstance_13(), item, divisor_0);
    destination.f(tmp$ret$9);
  }
  var checks = destination;
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= short)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var _iterator__ex2g4s_0 = parts.g();
      while (_iterator__ex2g4s_0.h()) {
        var p = _iterator__ex2g4s_0.i();
        if (i < p.length) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = p[i];
          out.f(element);
        }
      }
    }
     while (!(i === short));
  var inductionVariable_1 = 0;
  if (inductionVariable_1 < check)
    do {
      var i_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var _iterator__ex2g4s_1 = checks.g();
      while (_iterator__ex2g4s_1.h()) {
        var c = _iterator__ex2g4s_1.i();
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = c[i_0];
        out.f(element_0);
      }
    }
     while (inductionVariable_1 < check);
  return toByteArray(out);
}
function Companion_13() {
  Companion_instance_13 = this;
  this.ie_1 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
  var tmp = this;
  // Inline function 'kotlin.booleanArrayOf' call
  tmp.je_1 = booleanArrayOf([true, false, true, true, true, false, true]);
  var tmp_0 = this;
  var tmp_1 = Level_LOW_getInstance();
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$1 = new Int32Array([0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]);
  var tmp_2 = to(tmp_1, tmp$ret$1);
  var tmp_3 = Level_MEDIUM_getInstance();
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$2 = new Int32Array([0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28]);
  tmp_0.ke_1 = mapOf([tmp_2, to(tmp_3, tmp$ret$2)]);
  var tmp_4 = this;
  var tmp_5 = Level_LOW_getInstance();
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$3 = new Int32Array([0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25]);
  var tmp_6 = to(tmp_5, tmp$ret$3);
  var tmp_7 = Level_MEDIUM_getInstance();
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$4 = new Int32Array([0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49]);
  tmp_4.le_1 = mapOf([tmp_6, to(tmp_7, tmp$ret$4)]);
  this.me_1 = 16;
}
protoOf(Companion_13).ve = function (text, level) {
  var inductionVariable = 1;
  if (inductionVariable <= 40)
    $l$loop: do {
      var version = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var bits = pack(this, text, version);
      var most = capacity(this, version, level);
      if (bits.k() > most)
        continue $l$loop;
      // Inline function 'kotlin.math.min' call
      var b = most - bits.k() | 0;
      var tmp$ret$0 = Math.min(4, b);
      bits.pa(0, tmp$ret$0);
      bits.pa(0, (8 - (bits.k() % 8 | 0) | 0) % 8 | 0);
      var pad = 236;
      while (bits.k() < most) {
        bits.pa(pad, 8);
        pad = pad ^ 236 ^ 17;
      }
      return new QrCode(version, level, bits.qa());
    }
     while (inductionVariable <= 40);
  return null;
};
protoOf(Companion_13).we = function (text, level, $super) {
  level = level === VOID ? Level_MEDIUM_getInstance() : level;
  return $super === VOID ? this.ve(text, level) : $super.ve.call(this, text, level);
};
var Companion_instance_13;
function Companion_getInstance_13() {
  if (Companion_instance_13 == null)
    new Companion_13();
  return Companion_instance_13;
}
function drawFormat$bit(bits, i) {
  return !(((bits >>> i | 0) & 1) === 0);
}
function penalty$cell(turn, this$0, a, b) {
  return turn === 0 ? this$0.te_1[a][b] : this$0.te_1[b][a];
}
function penalty$light(this$0, turn, a, from) {
  var tmp0 = until(from, from + 4 | 0);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var inductionVariable = tmp0.v_1;
    var last = tmp0.w_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (!(!(0 <= it ? it < this$0.se_1 : false) || !penalty$cell(turn, this$0, a, it))) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
       while (!(element === last));
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
function Level_LOW_getInstance() {
  static_init_0();
  return Level_LOW_instance;
}
function Level_MEDIUM_getInstance() {
  static_init_0();
  return Level_MEDIUM_instance;
}
function QrCode(version, level, data) {
  Companion_getInstance_13();
  this.qe_1 = version;
  this.re_1 = level;
  this.se_1 = imul_0(this.qe_1, 4) + 17 | 0;
  var tmp = this;
  var tmp_0 = 0;
  var tmp_1 = this.se_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_2 = Array(tmp_1);
  while (tmp_0 < tmp_1) {
    tmp_2[tmp_0] = booleanArray(this.se_1);
    tmp_0 = tmp_0 + 1 | 0;
  }
  tmp.te_1 = tmp_2;
  var tmp_3 = this;
  var tmp_4 = 0;
  var tmp_5 = this.se_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_6 = Array(tmp_5);
  while (tmp_4 < tmp_5) {
    tmp_6[tmp_4] = booleanArray(this.se_1);
    tmp_4 = tmp_4 + 1 | 0;
  }
  tmp_3.ue_1 = tmp_6;
  drawFixed(this);
  drawData(this, withCorrection(this, data));
  var tmp0 = numberRangeToNumber(0, 7);
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlin.collections.minBy' call
    var iterator = tmp0.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var minElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$4 = minElem;
      break $l$block;
    }
    var it = minElem;
    mask(this, it);
    drawFormat(this, it);
    // Inline function 'kotlin.also' call
    var this_0 = penalty(this);
    mask(this, it);
    var minValue = this_0;
    do {
      var e = iterator.i();
      mask(this, e);
      drawFormat(this, e);
      // Inline function 'kotlin.also' call
      var this_1 = penalty(this);
      mask(this, e);
      var v = this_1;
      if (compareTo(minValue, v) > 0) {
        minElem = e;
        minValue = v;
      }
    }
     while (iterator.h());
    tmp$ret$4 = minElem;
  }
  var best = tmp$ret$4;
  mask(this, best);
  drawFormat(this, best);
}
protoOf(QrCode).xe = function (x, y) {
  return this.te_1[y][x];
};
function whole($this, text) {
  var tmp0_elvis_lhs = Text41_instance.af(text);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var all = tmp;
  if (all.length < 4)
    return null;
  var bytes = copyOf_2(all, all.length - 1 | 0);
  if (!(checksum($this, bytes) === last(all)))
    return null;
  var tmp_0;
  try {
    tmp_0 = read($this, new BitReader(bytes));
  } catch ($p) {
    var tmp_1;
    if ($p instanceof IllegalArgumentException) {
      var _unused_var__etf5q3 = $p;
      tmp_1 = null;
    } else {
      throw $p;
    }
    tmp_0 = tmp_1;
  }
  return tmp_0;
}
function read($this, bits) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(bits.ta(4) === 1)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var map = bits.ta(8);
  var crew = bits.ta(12);
  var side = bits.ta(2);
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_entries();
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    // Inline function 'kotlin.apply' call
    var this_1 = new Track();
    while (this_1.vd_1 < 540) {
      var held = bits.ta(6);
      var more = bits.ta(1) === 0 ? bits.ta(4) : bits.ta(10);
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!((this_1.vd_1 + more | 0) < 540)) {
        var message_0 = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
      }
      // Inline function 'kotlin.repeat' call
      var times = more + 1 | 0;
      var inductionVariable = 0;
      if (inductionVariable < times)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          this_1.bf(held / 2 | 0, (held % 2 | 0) === 1);
        }
         while (inductionVariable < times);
    }
    destination.f(this_1);
  }
  var tracks = destination;
  return new Replay(map, crew, tracks, side);
}
function checksum($this, bytes) {
  // Inline function 'kotlin.collections.fold' call
  var accumulator = 90;
  var inductionVariable = 0;
  var last = bytes.length;
  while (inductionVariable < last) {
    var element = bytes[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var sum = accumulator;
    accumulator = (imul_0(sum, 31) + element | 0) & 255;
  }
  var tmp$ret$0 = accumulator;
  return toByte(tmp$ret$0);
}
function Companion_14() {
  Companion_instance_14 = this;
  this.cf_1 = 1;
  this.df_1 = 12;
  this.ef_1 = _Char___init__impl__6a9atx(90);
}
protoOf(Companion_14).af = function (text) {
  var tmp0_elvis_lhs = whole(this, text);
  return tmp0_elvis_lhs == null ? endsWith(text, _Char___init__impl__6a9atx(90)) ? whole(this, dropLast_0(text, 1)) : null : tmp0_elvis_lhs;
};
var Companion_instance_14;
function Companion_getInstance_14() {
  if (Companion_instance_14 == null)
    new Companion_14();
  return Companion_instance_14;
}
function Replay(map, crew, tracks, side) {
  Companion_getInstance_14();
  side = side === VOID ? 0 : side;
  this.ff_1 = map;
  this.gf_1 = crew;
  this.hf_1 = tracks;
  this.if_1 = side;
  var containsArg = this.if_1;
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(0 <= containsArg ? containsArg <= 2 : false)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp;
  var tmp_0;
  var containsArg_0 = this.ff_1;
  if (0 <= containsArg_0 ? containsArg_0 < 256 : false) {
    var containsArg_1 = this.gf_1;
    tmp_0 = 0 <= containsArg_1 ? containsArg_1 < 4096 : false;
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = this.hf_1.k() === get_entries().k();
  } else {
    tmp = false;
  }
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!tmp) {
    var message_0 = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
}
protoOf(Replay).jf = function () {
  var out = new BitWriter();
  out.pa(1, 4);
  out.pa(this.ff_1, 8);
  out.pa(this.gf_1, 12);
  out.pa(this.if_1, 2);
  var _iterator__ex2g4s = this.hf_1.g();
  while (_iterator__ex2g4s.h()) {
    var track = _iterator__ex2g4s.i();
    var tick = 0;
    while (tick < 540) {
      var way = track.kf(tick);
      var button = track.lf(tick);
      var from = tick;
      while (tick < 540 && track.kf(tick) === way && track.lf(tick) === button) {
        tick = tick + 1 | 0;
      }
      out.pa(imul_0(way, 2) + (button ? 1 : 0) | 0, 6);
      var length = (tick - from | 0) - 1 | 0;
      if (length < 16) {
        out.pa(length, 5);
      } else {
        out.pa(1, 1);
        out.pa(length, 10);
      }
    }
  }
  var bytes = out.qa();
  var tmp = Text41_instance;
  // Inline function 'kotlin.collections.plus' call
  var element = checksum(Companion_getInstance_14(), bytes);
  // Inline function 'kotlin.byteArrayOf' call
  // Inline function 'kotlin.collections.plus' call
  var elements = new Int8Array([element]);
  var tmp$ret$0 = primitiveArrayConcat([bytes, elements]);
  var text = tmp.mf(tmp$ret$0);
  return isLetterOrDigit(last_2(text)) ? text : text + toString(_Char___init__impl__6a9atx(90));
};
function digits($this, $receiver, value, count) {
  var v = value;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < count)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      $receiver.p6(charCodeAt('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-:*$/', v % 41 | 0));
      v = v / 41 | 0;
    }
     while (inductionVariable < count);
}
function Text41() {
  this.ye_1 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-:*$/';
  this.ze_1 = 41;
}
protoOf(Text41).mf = function (bytes) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_1();
  var nestedLast = bytes.length - 1 | 0;
  var inductionVariable = 0;
  var last = getProgressionLastElement(0, nestedLast, 2);
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 2 | 0;
      var a = bytes[i] & 255;
      if ((i + 1 | 0) < bytes.length) {
        digits(Text41_instance, this_0, imul_0(a, 256) + (bytes[i + 1 | 0] & 255) | 0, 3);
      } else {
        digits(Text41_instance, this_0, a, 2);
      }
    }
     while (!(i === last));
  return this_0.toString();
};
protoOf(Text41).af = function (text) {
  if ((text.length % 3 | 0) === 1)
    return null;
  // Inline function 'kotlin.collections.mutableListOf' call
  var out = ArrayList_init_$Create$();
  var _iterator__ex2g4s = chunked(text, 3).g();
  while (_iterator__ex2g4s.h()) {
    var part = _iterator__ex2g4s.i();
    // Inline function 'kotlin.text.reversed' call
    // Inline function 'kotlin.text.fold' call
    var accumulator = 0;
    var indexedObject = toString_1(reversed_0(isCharSequence(part) ? part : THROW_CCE()));
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(indexedObject)) {
      var element = charSequenceGet(indexedObject, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var v = accumulator;
      var tmp = imul_0(v, 41);
      // Inline function 'kotlin.also' call
      var this_0 = indexOf_2('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-:*$/', element);
      if (this_0 < 0)
        return null;
      accumulator = tmp + this_0 | 0;
    }
    var value = accumulator;
    if (part.length === 3) {
      if (value > 65535)
        return null;
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = toByte(value >> 8);
      out.f(element_0);
    } else if (value > 255)
      return null;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_1 = toByte(value);
    out.f(element_1);
  }
  return toByteArray(out);
};
var Text41_instance;
function Text41_getInstance() {
  return Text41_instance;
}
var static_init_called_1;
function static_init_1() {
  if (static_init_called_1)
    return Unit_instance;
  static_init_called_1 = true;
  Runner_BRICK_instance = new Runner('BRICK', 0, 'Brick', 2);
  Runner_SPAN_instance = new Runner('SPAN', 1, 'Span', 2);
  Runner_BOLT_instance = new Runner('BOLT', 2, 'Bolt', 3);
  Runner_MIST_instance = new Runner('MIST', 3, 'Mist', 2);
  Runner_JIG_instance = new Runner('JIG', 4, 'Jig', 2);
}
var Runner_BRICK_instance;
var Runner_SPAN_instance;
var Runner_BOLT_instance;
var Runner_MIST_instance;
var Runner_JIG_instance;
function values() {
  static_init_1();
  return [Runner_BRICK_getInstance(), Runner_SPAN_getInstance(), Runner_BOLT_getInstance(), Runner_MIST_getInstance(), Runner_JIG_getInstance()];
}
function get_entries() {
  static_init_1();
  if ($ENTRIES == null)
    $ENTRIES = enumEntries(values());
  return $ENTRIES;
}
var $ENTRIES;
function Runner(name, ordinal, label, uses) {
  Enum.call(this, name, ordinal);
  this.pf_1 = label;
  this.qf_1 = uses;
}
function Runner_BRICK_getInstance() {
  static_init_1();
  return Runner_BRICK_instance;
}
function Runner_SPAN_getInstance() {
  static_init_1();
  return Runner_SPAN_instance;
}
function Runner_BOLT_getInstance() {
  static_init_1();
  return Runner_BOLT_instance;
}
function Runner_MIST_getInstance() {
  static_init_1();
  return Runner_MIST_instance;
}
function Runner_JIG_getInstance() {
  static_init_1();
  return Runner_JIG_instance;
}
function Companion_15() {
  this.rf_1 = 31;
  this.sf_1 = 32;
}
var Companion_instance_15;
function Companion_getInstance_15() {
  return Companion_instance_15;
}
function Track() {
  this.ud_1 = new Int8Array(540);
  this.vd_1 = 0;
}
protoOf(Track).kf = function (tick) {
  return tick < this.vd_1 ? this.ud_1[tick] & 31 : 0;
};
protoOf(Track).lf = function (tick) {
  return tick < this.vd_1 && this.ud_1[tick] >= 32;
};
protoOf(Track).bf = function (way, button) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(0 <= way ? way <= 16 : false)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (this.vd_1 < 540) {
    var _unary__edvuaz = this.vd_1;
    this.vd_1 = _unary__edvuaz + 1 | 0;
    this.ud_1[_unary__edvuaz] = toByte(way + (button ? 32 : 0) | 0);
  }
};
protoOf(Track).wd = function () {
  // Inline function 'kotlin.also' call
  var this_0 = new Track();
  var inductionVariable = 0;
  var last = this.vd_1;
  if (inductionVariable < last)
    do {
      var t = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this_0.bf(this.kf(t), false);
    }
     while (inductionVariable < last);
  return this_0;
};
protoOf(Track).equals = function (other) {
  var tmp;
  var tmp_0;
  if (other instanceof Track) {
    tmp_0 = this.vd_1 === other.vd_1;
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = contentEquals(this.ud_1, other.ud_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Track).hashCode = function () {
  return contentHashCode(this.ud_1);
};
function get_WARM_UP() {
  _init_properties_WarmUp_kt__git28();
  return WARM_UP;
}
var WARM_UP;
var properties_initialized_WarmUp_kt_6lypvi;
function _init_properties_WarmUp_kt__git28() {
  if (!properties_initialized_WarmUp_kt_6lypvi) {
    properties_initialized_WarmUp_kt_6lypvi = true;
    WARM_UP = new GameMap('Warm-up', listOf_0(['......   .....', '.*..1.   ...*.', '......   .....', '.*..2.   ...*.', '......   .....']));
  }
}
function near($this, ax, ay, bx, by, r) {
  var dx = ax - bx | 0;
  var dy = ay - by | 0;
  return abs_0(dx) <= r && abs_0(dy) <= r && (imul_0(dx, dx) + imul_0(dy, dy) | 0) <= imul_0(r, r);
}
function tell($this, kind, who, x, y) {
  var tmp0 = $this.nc_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new Event(kind, who, x, y);
  tmp0.f(element);
}
function move($this, b, way, button) {
  var pressed = button && !b.qd_1;
  b.qd_1 = button;
  b.cd_1 = way > 0;
  if (way > 0)
    b.bd_1 = imul_0(way - 1 | 0, 1024) / 16 | 0;
  if (b.ld_1 > 0) {
    b.ld_1 = b.ld_1 - 1 | 0;
    var gone = 20 - b.ld_1 | 0;
    b.zc_1 = b.od_1 + (imul_0(b.md_1 - b.od_1 | 0, gone) / 20 | 0) | 0;
    b.ad_1 = b.pd_1 + (imul_0(b.nd_1 - b.pd_1 | 0, gone) / 20 | 0) | 0;
    if (b.ld_1 === 0) {
      tell($this, Kind_LAND_getInstance(), b.yc_1, b.zc_1, b.ad_1);
    }
    return Unit_instance;
  }
  if (pressed && !b.rd()) {
    if (b.dd_1 > 0 && act($this, b)) {
      b.dd_1 = b.dd_1 - 1 | 0;
      b.fd_1 = -1;
    } else {
      b.fd_1 = $this.cc_1;
      tell($this, Kind_NOPE_getInstance(), b.yc_1, b.zc_1, b.ad_1);
    }
    if (b.ld_1 > 0)
      return Unit_instance;
  }
  if (way === 0)
    return Unit_instance;
  var dx = imul_0(cosine(b.bd_1), 78) / 1024 | 0;
  var dy = imul_0(sine(b.bd_1), 78) / 1024 | 0;
  var wentX = slide($this, b, dx, 0);
  var wentY = slide($this, b, 0, dy);
  var stuck = abs_0(dx) > abs_0(dy) ? !wentX : abs_0(dy) > abs_0(dx) ? !wentY : !wentX && !wentY;
  if (stuck) {
    roundCorner($this, b, dx, dy);
  }
}
function slide($this, b, dx, dy) {
  var tmp0 = abs_0(dx);
  // Inline function 'kotlin.math.max' call
  var b_0 = abs_0(dy);
  var left = Math.max(tmp0, b_0);
  if (left === 0)
    return false;
  var sx = compareTo(dx, 0);
  var sy = compareTo(dy, 0);
  if ($this.tf(b.zc_1 + dx | 0, b.ad_1 + dy | 0)) {
    b.zc_1 = b.zc_1 + dx | 0;
    b.ad_1 = b.ad_1 + dy | 0;
    return true;
  }
  var went = false;
  $l$loop: while (left > 0) {
    // Inline function 'kotlin.math.min' call
    var a = left;
    var s = Math.min(a, 8);
    if (!$this.tf(b.zc_1 + imul_0(sx, s) | 0, b.ad_1 + imul_0(sy, s) | 0))
      break $l$loop;
    b.zc_1 = b.zc_1 + imul_0(sx, s) | 0;
    b.ad_1 = b.ad_1 + imul_0(sy, s) | 0;
    left = left - s | 0;
    went = true;
  }
  return went;
}
function roundCorner($this, b, dx, dy) {
  var inductionVariable = 1;
  if (inductionVariable <= 16)
    do {
      var off = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.intArrayOf' call
      var indexedObject = new Int32Array([-1, 1]);
      var inductionVariable_0 = 0;
      var last = indexedObject.length;
      while (inductionVariable_0 < last) {
        var side = indexedObject[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var o = imul_0(imul_0(off, 40), side);
        var _destruct__k2r9zo = abs_0(dx) > abs_0(dy) ? to(0, o) : to(o, 0);
        var px = _destruct__k2r9zo.y7();
        var py = _destruct__k2r9zo.z7();
        var _destruct__k2r9zo_0 = abs_0(dx) > abs_0(dy) ? to(dx, 0) : to(0, dy);
        var mx = _destruct__k2r9zo_0.y7();
        var my = _destruct__k2r9zo_0.z7();
        if ($this.tf((b.zc_1 + px | 0) + mx | 0, (b.ad_1 + py | 0) + my | 0) && $this.tf(b.zc_1 + px | 0, b.ad_1 + py | 0)) {
          // Inline function 'kotlin.math.min' call
          var a = abs_0(o);
          var tmp$ret$1 = Math.min(a, 78);
          var s = imul_0(tmp$ret$1, side);
          if (!(px === 0)) {
            b.zc_1 = b.zc_1 + s | 0;
          } else {
            b.ad_1 = b.ad_1 + s | 0;
          }
          return Unit_instance;
        }
      }
    }
     while (inductionVariable <= 16);
}
function isFloor($this, col, row) {
  if ($this.zb_1.mb(col, row))
    return false;
  if ($this.zb_1.nb(col, row))
    return $this.uf(col, row);
  var g = $this.zb_1.ob(col, row);
  return g < 0 || $this.hc_1[g];
}
function act($this, b) {
  var aim = $this.vf(b);
  var runner = get_entries().j(b.yc_1);
  if (aim.l() || ($this.wf() && (runner.equals(Runner_MIST_getInstance()) || runner.equals(Runner_JIG_getInstance()))))
    return false;
  switch (runner.w1_1) {
    case 0:
      // Inline function 'kotlin.collections.plusAssign' call

      var this_0 = $this.lc_1;
      addAll(this_0, aim);
      tell($this, Kind_WEIGHT_getInstance(), b.yc_1, aim.j(0).qb_1, aim.j(0).rb_1);
      break;
    case 1:
      // Inline function 'kotlin.collections.plusAssign' call

      var this_1 = $this.mc_1;
      addAll(this_1, aim);
      tell($this, Kind_BRIDGE_getInstance(), b.yc_1, aim.j(aim.k() / 2 | 0).qb_1, aim.j(aim.k() / 2 | 0).rb_1);
      break;
    case 2:
      b.od_1 = b.zc_1;
      b.pd_1 = b.ad_1;
      b.md_1 = aim.j(0).qb_1;
      b.nd_1 = aim.j(0).rb_1;
      b.ld_1 = 20;
      tell($this, Kind_LEAP_getInstance(), b.yc_1, b.zc_1, b.ad_1);
      break;
    case 3:
      var tmp0 = $this.jc_1;
      // Inline function 'kotlin.collections.plusAssign' call

      var element = new Patch(b.zc_1, b.ad_1, $this.cc_1, $this.cc_1 + 240 | 0);
      tmp0.f(element);
      tell($this, Kind_FOG_getInstance(), b.yc_1, b.zc_1, b.ad_1);
      break;
    case 4:
      var tmp0_0 = $this.kc_1;
      // Inline function 'kotlin.collections.plusAssign' call

      var element_0 = new Patch(b.zc_1, b.ad_1, $this.cc_1, $this.cc_1 + 240 | 0);
      tmp0_0.f(element_0);
      tell($this, Kind_DECOY_getInstance(), b.yc_1, b.zc_1, b.ad_1);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return true;
}
function plateNear($this, b) {
  var here = new Spot(b.zc_1, b.ad_1);
  var inductionVariable = here.tb() - 1 | 0;
  var last = here.tb() + 1 | 0;
  if (inductionVariable <= last)
    do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = here.sb() - 1 | 0;
      var last_0 = here.sb() + 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var s = Companion_instance_11.kb(c, r);
          var tmp;
          if ($this.zb_1.pb(c, r) >= 0 && !$this.lc_1.r(s)) {
            var tmp0 = abs_0(s.qb_1 - b.zc_1 | 0);
            // Inline function 'kotlin.math.max' call
            var b_0 = abs_0(s.rb_1 - b.ad_1 | 0);
            tmp = Math.max(tmp0, b_0) <= 1400;
          } else {
            tmp = false;
          }
          if (tmp)
            return s;
        }
         while (!(c === last_0));
    }
     while (!(r === last));
  return null;
}
function gapAhead($this, b) {
  var ahead = ((b.bd_1 + 128 | 0) / 256 | 0) % 4 | 0;
  var slant = b.bd_1 % 256 | 0;
  if (slant === 0)
    return gap($this, b, ahead);
  var aside = slant < 128 ? (ahead + 1 | 0) % 4 | 0 : (ahead + 3 | 0) % 4 | 0;
  // Inline function 'kotlin.collections.ifEmpty' call
  var this_0 = gap($this, b, ahead);
  var tmp;
  if (this_0.l()) {
    tmp = gap($this, b, aside);
  } else {
    tmp = this_0;
  }
  return tmp;
}
function gap($this, b, quarter) {
  // Inline function 'kotlin.intArrayOf' call
  var dc = (new Int32Array([1, 0, -1, 0]))[quarter];
  // Inline function 'kotlin.intArrayOf' call
  var dr = (new Int32Array([0, 1, 0, -1]))[quarter];
  var here = new Spot(b.zc_1, b.ad_1);
  var c = here.sb() + dc | 0;
  var r = here.tb() + dr | 0;
  if (isFloor($this, c, r)) {
    c = c + dc | 0;
    r = r + dr | 0;
  }
  // Inline function 'kotlin.collections.mutableListOf' call
  var gap = ArrayList_init_$Create$();
  while (gap.k() <= 3 && $this.zb_1.nb(c, r) && !$this.uf(c, r)) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element = Companion_instance_11.kb(c, r);
    gap.f(element);
    c = c + dc | 0;
    r = r + dr | 0;
  }
  return gap.k() > 3 || $this.zb_1.nb(c, r) || $this.zb_1.mb(c, r) ? emptyList() : gap;
}
function landing($this, b) {
  var dx = cosine(b.bd_1);
  var dy = sine(b.bd_1);
  var land = null;
  var inductionVariable = 128;
  var last = getProgressionLastElement(128, 3072, 128);
  if (inductionVariable <= last)
    $l$loop: do {
      var d = inductionVariable;
      inductionVariable = inductionVariable + 128 | 0;
      var s = new Spot(b.zc_1 + (imul_0(dx, d) / 1024 | 0) | 0, b.ad_1 + (imul_0(dy, d) / 1024 | 0) | 0);
      // Inline function 'kotlin.floorDiv' call
      var this_0 = s.qb_1;
      var q = this_0 / 1024 | 0;
      if ((this_0 ^ 1024) < 0 && !(imul_0(q, 1024) === this_0)) {
        q = q - 1 | 0;
      }
      var tmp = q;
      // Inline function 'kotlin.floorDiv' call
      var this_1 = s.rb_1;
      var q_0 = this_1 / 1024 | 0;
      if ((this_1 ^ 1024) < 0 && !(imul_0(q_0, 1024) === this_1)) {
        q_0 = q_0 - 1 | 0;
      }
      var tmp$ret$1 = q_0;
      var g = $this.zb_1.ob(tmp, tmp$ret$1);
      var tmp_0;
      // Inline function 'kotlin.floorDiv' call
      var this_2 = s.qb_1;
      var q_1 = this_2 / 1024 | 0;
      if ((this_2 ^ 1024) < 0 && !(imul_0(q_1, 1024) === this_2)) {
        q_1 = q_1 - 1 | 0;
      }
      var tmp_1 = q_1;
      // Inline function 'kotlin.floorDiv' call
      var this_3 = s.rb_1;
      var q_2 = this_3 / 1024 | 0;
      if ((this_3 ^ 1024) < 0 && !(imul_0(q_2, 1024) === this_3)) {
        q_2 = q_2 - 1 | 0;
      }
      var tmp$ret$3 = q_2;
      if ($this.zb_1.mb(tmp_1, tmp$ret$3)) {
        tmp_0 = true;
      } else {
        tmp_0 = (g >= 0 && !$this.hc_1[g]);
      }
      if (tmp_0)
        break $l$loop;
      if (d >= 1024 && $this.tf(s.qb_1, s.rb_1))
        land = s;
    }
     while (!(d === last));
  return land;
}
function setGates($this) {
  var inductionVariable = 0;
  if (inductionVariable < 4)
    do {
      var g = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp;
      var tmp0 = $this.lc_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.l();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if ($this.zb_1.pb(element.sb(), element.tb()) === g) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      if (tmp$ret$0) {
        tmp = true;
      } else {
        var tmp0_0 = $this.dc_1;
        var tmp$ret$2;
        $l$block_2: {
          // Inline function 'kotlin.collections.any' call
          var tmp_1;
          if (isInterface(tmp0_0, Collection)) {
            tmp_1 = tmp0_0.l();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$2 = false;
            break $l$block_2;
          }
          var _iterator__ex2g4s_0 = tmp0_0.g();
          while (_iterator__ex2g4s_0.h()) {
            var element_0 = _iterator__ex2g4s_0.i();
            if (!element_0.rd() && element_0.ld_1 === 0 && $this.zb_1.pb(element_0.zc_1 / 1024 | 0, element_0.ad_1 / 1024 | 0) === g) {
              tmp$ret$2 = true;
              break $l$block_2;
            }
          }
          tmp$ret$2 = false;
        }
        tmp = tmp$ret$2;
      }
      var down = tmp;
      var tmp_2;
      if (down) {
        tmp_2 = true;
      } else {
        var tmp_3;
        if ($this.hc_1[g]) {
          var tmp0_1 = $this.dc_1;
          var tmp$ret$4;
          $l$block_4: {
            // Inline function 'kotlin.collections.any' call
            var tmp_4;
            if (isInterface(tmp0_1, Collection)) {
              tmp_4 = tmp0_1.l();
            } else {
              tmp_4 = false;
            }
            if (tmp_4) {
              tmp$ret$4 = false;
              break $l$block_4;
            }
            var _iterator__ex2g4s_1 = tmp0_1.g();
            while (_iterator__ex2g4s_1.h()) {
              var element_1 = _iterator__ex2g4s_1.i();
              if (standsIn($this, element_1, g)) {
                tmp$ret$4 = true;
                break $l$block_4;
              }
            }
            tmp$ret$4 = false;
          }
          tmp_3 = tmp$ret$4;
        } else {
          tmp_3 = false;
        }
        tmp_2 = tmp_3;
      }
      var open = tmp_2;
      if (!(open === $this.hc_1[g])) {
        $this.hc_1[g] = open;
        tell($this, open ? Kind_GATE_OPEN_getInstance() : Kind_GATE_SHUT_getInstance(), g, 0, 0);
      }
    }
     while (inductionVariable < 4);
}
function standsIn($this, b, gate) {
  // Inline function 'kotlin.floorDiv' call
  var this_0 = b.ad_1 - 310 | 0;
  var q = this_0 / 1024 | 0;
  if ((this_0 ^ 1024) < 0 && !(imul_0(q, 1024) === this_0)) {
    q = q - 1 | 0;
  }
  var inductionVariable = q;
  // Inline function 'kotlin.floorDiv' call
  var this_1 = b.ad_1 + 310 | 0;
  var q_0 = this_1 / 1024 | 0;
  if ((this_1 ^ 1024) < 0 && !(imul_0(q_0, 1024) === this_1)) {
    q_0 = q_0 - 1 | 0;
  }
  var last = q_0;
  if (inductionVariable <= last)
    do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.floorDiv' call
      var this_2 = b.zc_1 - 310 | 0;
      var q_1 = this_2 / 1024 | 0;
      if ((this_2 ^ 1024) < 0 && !(imul_0(q_1, 1024) === this_2)) {
        q_1 = q_1 - 1 | 0;
      }
      var inductionVariable_0 = q_1;
      // Inline function 'kotlin.floorDiv' call
      var this_3 = b.zc_1 + 310 | 0;
      var q_2 = this_3 / 1024 | 0;
      if ((this_3 ^ 1024) < 0 && !(imul_0(q_2, 1024) === this_3)) {
        q_2 = q_2 - 1 | 0;
      }
      var last_0 = q_2;
      if (inductionVariable_0 <= last_0)
        do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if ($this.zb_1.ob(c, r) === gate)
            return true;
        }
         while (!(c === last_0));
    }
     while (!(r === last));
  return false;
}
function look($this) {
  if ($this.wf())
    return Unit_instance;
  var iterator = $this.zb_1.ib_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    var lure_0 = lure($this, l);
    var goal = !(lure_0 == null) ? angleOf(lure_0.yf_1 - l.ub_1.qb_1 | 0, lure_0.zf_1 - l.ub_1.rb_1 | 0) : Companion_instance_16.xf(l, $this.cc_1);
    // Inline function 'kotlin.mod' call
    var r = ($this.ic_1[i] + coerceIn_0(turnBetween($this.ic_1[i], goal), -14, 14) | 0) % 1024 | 0;
    var tmp$ret$0 = r + (1024 & ((r ^ 1024) & (r | (-r | 0))) >> 31) | 0;
    $this.ic_1[i] = tmp$ret$0;
  }
  var _iterator__ex2g4s = $this.dc_1.g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var b = _iterator__ex2g4s.i();
    if (b.rd())
      continue $l$loop;
    var tmp = b;
    var tmp_0;
    var tmp0 = get_indices_3($this.zb_1.ib_1);
    var tmp$ret$1;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_1;
      if (isInterface(tmp0, Collection)) {
        tmp_1 = tmp0.l();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$1 = false;
        break $l$block_0;
      }
      var inductionVariable = tmp0.v_1;
      var last = tmp0.w_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (sees($this, it, b.zc_1, b.ad_1)) {
            tmp$ret$1 = true;
            break $l$block_0;
          }
        }
         while (!(element === last));
      tmp$ret$1 = false;
    }
    if (tmp$ret$1) {
      tmp_0 = b.id_1 + 1 | 0;
    } else {
      // Inline function 'kotlin.math.max' call
      var b_0 = b.id_1 - 1 | 0;
      tmp_0 = Math.max(0, b_0);
    }
    tmp.id_1 = tmp_0;
    if (b.id_1 >= 18) {
      b.jd_1 = $this.cc_1;
      var tmp_2 = b;
      var tmp0_0 = get_indices_3($this.zb_1.ib_1);
      var tmp$ret$4;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_3;
        if (isInterface(tmp0_0, Collection)) {
          tmp_3 = tmp0_0.l();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$4 = false;
          break $l$block_2;
        }
        var inductionVariable_0 = tmp0_0.v_1;
        var last_0 = tmp0_0.w_1;
        if (inductionVariable_0 <= last_0)
          do {
            var element_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var it_0 = element_0;
            if (sees($this, it_0, b.zc_1, b.ad_1) && !(lure($this, $this.zb_1.ib_1.j(it_0)) == null)) {
              tmp$ret$4 = true;
              break $l$block_2;
            }
          }
           while (!(element_0 === last_0));
        tmp$ret$4 = false;
      }
      tmp_2.kd_1 = tmp$ret$4;
      var inductionVariable_1 = 0;
      var last_1 = $this.fc_1.length - 1 | 0;
      if (inductionVariable_1 <= last_1)
        do {
          var i_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if ($this.fc_1[i_0] === b.yc_1) {
            $this.ec_1[i_0] = -1;
            $this.fc_1[i_0] = -1;
            $this.gc_1[i_0] = true;
          }
        }
         while (inductionVariable_1 <= last_1);
      tell($this, Kind_CAUGHT_getInstance(), b.yc_1, b.zc_1, b.ad_1);
    }
  }
}
function lure($this, l) {
  var tmp0 = $this.kc_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.lastOrNull' call
    var iterator = tmp0.q(tmp0.k());
    while (iterator.d3()) {
      var element = iterator.e3();
      if (near(Companion_instance_16, element.yf_1, element.zf_1, l.ub_1.qb_1, l.ub_1.rb_1, 8192)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
}
function sees($this, lookout, x, y) {
  var l = $this.zb_1.ib_1.j(lookout).ub_1;
  var dx = x - l.qb_1 | 0;
  var dy = y - l.rb_1 | 0;
  if (!near(Companion_instance_16, x, y, l.qb_1, l.rb_1, 6656))
    return false;
  var a = $this.ic_1[lookout] - 60 | 0;
  var z = $this.ic_1[lookout] + 60 | 0;
  if ((imul_0(cosine(a), dy) - imul_0(sine(a), dx) | 0) < 0 || (imul_0(cosine(z), dy) - imul_0(sine(z), dx) | 0) > 0)
    return false;
  return clearFor($this, l, dx, dy) >= 1024;
}
function clearFor($this, from, dx, dy) {
  var tmp0 = abs_0(dx);
  // Inline function 'kotlin.math.max' call
  var b = abs_0(dy);
  // Inline function 'kotlin.math.max' call
  var b_0 = Math.max(tmp0, b) / 128 | 0;
  var steps = Math.max(1, b_0);
  var inductionVariable = 1;
  if (inductionVariable <= steps)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var x = from.qb_1 + (imul_0(dx, i) / steps | 0) | 0;
      var y = from.rb_1 + (imul_0(dy, i) / steps | 0) | 0;
      if (blocksSight($this, x, y, from))
        return imul_0(i - 1 | 0, 1024) / steps | 0;
    }
     while (!(i === steps));
  return 1024;
}
function blocksSight($this, x, y, from) {
  // Inline function 'kotlin.floorDiv' call
  var q = x / 1024 | 0;
  if ((x ^ 1024) < 0 && !(imul_0(q, 1024) === x)) {
    q = q - 1 | 0;
  }
  var c = q;
  // Inline function 'kotlin.floorDiv' call
  var q_0 = y / 1024 | 0;
  if ((y ^ 1024) < 0 && !(imul_0(q_0, 1024) === y)) {
    q_0 = q_0 - 1 | 0;
  }
  var r = q_0;
  if (c === from.sb() && r === from.tb())
    return false;
  var g = $this.zb_1.ob(c, r);
  var tmp;
  if ($this.zb_1.mb(c, r) || (g >= 0 && !$this.hc_1[g])) {
    tmp = true;
  } else {
    var tmp0 = $this.jc_1;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.l();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$2 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (near(Companion_instance_16, x, y, element.yf_1, element.zf_1, 1900)) {
          tmp$ret$2 = true;
          break $l$block_0;
        }
      }
      tmp$ret$2 = false;
    }
    tmp = tmp$ret$2;
  }
  return tmp;
}
function takeLights($this) {
  var _iterator__ex2g4s = $this.dc_1.g();
  while (_iterator__ex2g4s.h()) {
    var b = _iterator__ex2g4s.i();
    var iterator = $this.zb_1.gb_1.g();
    var index = 0;
    $l$loop_1: while (iterator.h()) {
      var i = index;
      index = index + 1 | 0;
      var l = iterator.i();
      if ($this.ec_1[i] >= 0 || b.ed_1 === 0)
        continue $l$loop_1;
      if (!near(Companion_instance_16, b.zc_1, b.ad_1, l.qb_1, l.rb_1, 1040) && !near(Companion_instance_16, b.zc_1, b.ad_1, l.qb_1, l.rb_1 - 360 | 0, 1040))
        continue $l$loop_1;
      var owner = $this.bc_1.j(b.yc_1)[i];
      if (owner >= 0 && !$this.dc_1.j(owner).rd()) {
        if (!b.rd())
          b.hd_1 = $this.cc_1;
        b.gd_1 = i;
        continue $l$loop_1;
      }
      if (b.rd()) {
        if (!$this.gc_1[i]) {
          b.ed_1 = b.ed_1 - 1 | 0;
        }
        $this.gc_1[i] = true;
      } else {
        b.ed_1 = b.ed_1 - 1 | 0;
        $this.ec_1[i] = $this.cc_1;
        $this.fc_1[i] = b.yc_1;
        tell($this, Kind_LIGHT_getInstance(), b.yc_1, l.qb_1, l.rb_1);
      }
    }
  }
}
function Companion_16() {
  this.qc_1 = 4;
  this.rc_1 = 3;
  this.sc_1 = 128;
  this.tc_1 = 128;
  this.uc_1 = 2;
  this.vc_1 = 640;
  this.wc_1 = 40;
}
protoOf(Companion_16).xf = function (l, tick) {
  // Inline function 'kotlin.mod' call
  var r = (l.vb_1 + (imul_0(l.wb_1, sine(imul_0(tick + l.yb_1 | 0, 1024) / l.xb_1 | 0)) / 1024 | 0) | 0) % 1024 | 0;
  return r + (1024 & ((r ^ 1024) & (r | (-r | 0))) >> 31) | 0;
};
protoOf(Companion_16).td = function (map, tracks) {
  var tmp = 0;
  var tmp_0 = map.gb_1.k();
  var tmp_1 = new Int32Array(tmp_0);
  while (tmp < tmp_0) {
    tmp_1[tmp] = -1;
    tmp = tmp + 1 | 0;
  }
  var all = mutableListOf([tmp_1]);
  var inductionVariable = 1;
  var last = tracks.k();
  if (inductionVariable < last)
    do {
      var n = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.also' call
      var this_0 = new World(map, take(tracks, n), toList(all));
      while (!this_0.xd())
        this_0.sd();
      // Inline function 'kotlin.collections.plusAssign' call
      var element = this_0.fc_1;
      all.f(element);
    }
     while (inductionVariable < last);
  return all;
};
protoOf(Companion_16).xc = function (map, tracks) {
  // Inline function 'kotlin.also' call
  var this_0 = new World(map, tracks);
  while (!this_0.xd())
    this_0.sd();
  return this_0;
};
var Companion_instance_16;
function Companion_getInstance_16() {
  return Companion_instance_16;
}
function World$step$lambda(this$0) {
  return function (it) {
    return it.bg_1 <= this$0.cc_1;
  };
}
function World$step$lambda_0(this$0) {
  return function (it) {
    return it.bg_1 <= this$0.cc_1;
  };
}
function World(map, tracks, promises) {
  promises = promises === VOID ? Companion_instance_16.td(map, tracks) : promises;
  this.zb_1 = map;
  this.ac_1 = tracks;
  this.bc_1 = promises;
  this.cc_1 = 0;
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_indices_3(this.ac_1);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v_1;
  var last = this_0.w_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = item;
      var tmp$ret$2 = new Body(it, this.zb_1.hb_1.j(it));
      destination.f(tmp$ret$2);
    }
     while (!(item === last));
  tmp.dc_1 = destination;
  var tmp_0 = this;
  var tmp_1 = 0;
  var tmp_2 = this.zb_1.gb_1.k();
  var tmp_3 = new Int32Array(tmp_2);
  while (tmp_1 < tmp_2) {
    tmp_3[tmp_1] = -1;
    tmp_1 = tmp_1 + 1 | 0;
  }
  tmp_0.ec_1 = tmp_3;
  var tmp_4 = this;
  var tmp_5 = 0;
  var tmp_6 = this.zb_1.gb_1.k();
  var tmp_7 = new Int32Array(tmp_6);
  while (tmp_5 < tmp_6) {
    tmp_7[tmp_5] = -1;
    tmp_5 = tmp_5 + 1 | 0;
  }
  tmp_4.fc_1 = tmp_7;
  this.gc_1 = booleanArray(this.zb_1.gb_1.k());
  this.hc_1 = booleanArray(4);
  var tmp_8 = this;
  var tmp_9 = 0;
  var tmp_10 = this.zb_1.ib_1.k();
  var tmp_11 = new Int32Array(tmp_10);
  while (tmp_9 < tmp_10) {
    var tmp_12 = tmp_9;
    tmp_11[tmp_12] = Companion_instance_16.xf(this.zb_1.ib_1.j(tmp_12), 0);
    tmp_9 = tmp_9 + 1 | 0;
  }
  tmp_8.ic_1 = tmp_11;
  var tmp_13 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_13.jc_1 = ArrayList_init_$Create$();
  var tmp_14 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_14.kc_1 = ArrayList_init_$Create$();
  var tmp_15 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_15.lc_1 = ArrayList_init_$Create$();
  var tmp_16 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_16.mc_1 = ArrayList_init_$Create$();
  var tmp_17 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_17.nc_1 = ArrayList_init_$Create$();
}
protoOf(World).wf = function () {
  var tmp0 = this.ec_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.none' call
    var inductionVariable = 0;
    var last = tmp0.length;
    while (inductionVariable < last) {
      var element = tmp0[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (element < 0) {
        tmp$ret$0 = false;
        break $l$block;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(World).xd = function () {
  return this.cc_1 >= 540;
};
protoOf(World).pc = function () {
  // Inline function 'kotlin.collections.count' call
  var count = 0;
  var indexedObject = this.ec_1;
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var element = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (element >= 0) {
      count = count + 1 | 0;
    }
  }
  return count;
};
protoOf(World).oc = function () {
  return max(this.ec_1);
};
protoOf(World).sd = function () {
  this.nc_1.s2();
  removeAll(this.jc_1, World$step$lambda(this));
  removeAll(this.kc_1, World$step$lambda_0(this));
  var _iterator__ex2g4s = this.dc_1.g();
  while (_iterator__ex2g4s.h()) {
    var b = _iterator__ex2g4s.i();
    move(this, b, this.ac_1.j(b.yc_1).kf(this.cc_1), this.ac_1.j(b.yc_1).lf(this.cc_1));
  }
  setGates(this);
  look(this);
  takeLights(this);
  this.cc_1 = this.cc_1 + 1 | 0;
};
protoOf(World).tf = function (x, y) {
  // Inline function 'kotlin.floorDiv' call
  var this_0 = x - 310 | 0;
  var q = this_0 / 1024 | 0;
  if ((this_0 ^ 1024) < 0 && !(imul_0(q, 1024) === this_0)) {
    q = q - 1 | 0;
  }
  var c0 = q;
  // Inline function 'kotlin.floorDiv' call
  var this_1 = x + 310 | 0;
  var q_0 = this_1 / 1024 | 0;
  if ((this_1 ^ 1024) < 0 && !(imul_0(q_0, 1024) === this_1)) {
    q_0 = q_0 - 1 | 0;
  }
  var c1 = q_0;
  // Inline function 'kotlin.floorDiv' call
  var this_2 = y - 310 | 0;
  var q_1 = this_2 / 1024 | 0;
  if ((this_2 ^ 1024) < 0 && !(imul_0(q_1, 1024) === this_2)) {
    q_1 = q_1 - 1 | 0;
  }
  var r0 = q_1;
  // Inline function 'kotlin.floorDiv' call
  var this_3 = y + 310 | 0;
  var q_2 = this_3 / 1024 | 0;
  if ((this_3 ^ 1024) < 0 && !(imul_0(q_2, 1024) === this_3)) {
    q_2 = q_2 - 1 | 0;
  }
  var r1 = q_2;
  var inductionVariable = r0;
  if (inductionVariable <= r1)
    do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = c0;
      if (inductionVariable_0 <= c1)
        do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (!isFloor(this, c, r))
            return false;
        }
         while (!(c === c1));
    }
     while (!(r === r1));
  return true;
};
protoOf(World).uf = function (col, row) {
  var tmp0 = this.mc_1;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.sb() === col && element.tb() === row) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(World).vf = function (b) {
  var tmp;
  if (b.rd() || b.dd_1 === 0 || b.ld_1 > 0) {
    tmp = emptyList();
  } else if (b.yc_1 === Runner_BRICK_getInstance().w1_1) {
    tmp = listOfNotNull(plateNear(this, b));
  } else if (b.yc_1 === Runner_SPAN_getInstance().w1_1) {
    tmp = gapAhead(this, b);
  } else if (b.yc_1 === Runner_BOLT_getInstance().w1_1) {
    tmp = listOfNotNull(landing(this, b));
  } else if (b.yc_1 === Runner_MIST_getInstance().w1_1) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.zb_1.ib_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = item.ub_1;
      destination.f(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = destination.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      if (near(Companion_instance_16, b.zc_1, b.ad_1, element.qb_1, element.rb_1, 8556)) {
        destination_0.f(element);
      }
    }
    tmp = destination_0;
  } else {
    // Inline function 'kotlin.collections.map' call
    var this_1 = this.zb_1.ib_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_1 = this_1.g();
    while (_iterator__ex2g4s_1.h()) {
      var item_0 = _iterator__ex2g4s_1.i();
      var tmp$ret$8 = item_0.ub_1;
      destination_1.f(tmp$ret$8);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_2 = destination_1.g();
    while (_iterator__ex2g4s_2.h()) {
      var element_0 = _iterator__ex2g4s_2.i();
      if (near(Companion_instance_16, b.zc_1, b.ad_1, element_0.qb_1, element_0.rb_1, 8192)) {
        destination_2.f(element_0);
      }
    }
    tmp = destination_2;
  }
  return tmp;
};
protoOf(World).cg = function (lookout) {
  var l = this.zb_1.ib_1.j(lookout).ub_1;
  if (this.wf())
    return listOf(l);
  var tmp = listOf(l);
  // Inline function 'kotlin.collections.map' call
  var this_0 = step(numberRangeToNumber(-60, 60), 2);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v_1;
  var last = this_0.w_1;
  var step_0 = this_0.x_1;
  if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + step_0 | 0;
      var a = item;
      var dx = imul_0(6656, cosine(this.ic_1[lookout] + a | 0)) / 1024 | 0;
      var dy = imul_0(6656, sine(this.ic_1[lookout] + a | 0)) / 1024 | 0;
      var far = clearFor(this, l, dx, dy);
      var step_1 = 128;
      while (far < 1024 && step_1 > 0) {
        // Inline function 'kotlin.math.min' call
        var b = far + (imul_0(step_1, 1024) / 6656 | 0) | 0;
        var on = Math.min(1024, b);
        if (!blocksSight(this, l.qb_1 + (imul_0(dx, on) / 1024 | 0) | 0, l.rb_1 + (imul_0(dy, on) / 1024 | 0) | 0, l))
          far = on;
        step_1 = step_1 / 2 | 0;
      }
      var tmp$ret$2 = new Spot(l.qb_1 + (imul_0(dx, far) / 1024 | 0) | 0, l.rb_1 + (imul_0(dy, far) / 1024 | 0) | 0);
      destination.f(tmp$ret$2);
    }
     while (!(item === last));
  return plus_0(tmp, destination);
};
function Body(who, start) {
  this.yc_1 = who;
  this.zc_1 = start.qb_1;
  this.ad_1 = start.rb_1;
  this.bd_1 = 0;
  this.cd_1 = false;
  this.dd_1 = get_entries().j(this.yc_1).qf_1;
  this.ed_1 = 2;
  this.fd_1 = -1;
  this.gd_1 = -1;
  this.hd_1 = -1;
  this.id_1 = 0;
  this.jd_1 = -1;
  this.kd_1 = false;
  this.ld_1 = 0;
  this.md_1 = 0;
  this.nd_1 = 0;
  this.od_1 = 0;
  this.pd_1 = 0;
  this.qd_1 = false;
}
protoOf(Body).rd = function () {
  return this.jd_1 >= 0;
};
function Patch(x, y, since, until) {
  this.yf_1 = x;
  this.zf_1 = y;
  this.ag_1 = since;
  this.bg_1 = until;
}
var static_init_called_2;
function static_init_2() {
  if (static_init_called_2)
    return Unit_instance;
  static_init_called_2 = true;
  Kind_LIGHT_instance = new Kind_0('LIGHT', 0);
  Kind_GATE_OPEN_instance = new Kind_0('GATE_OPEN', 1);
  Kind_GATE_SHUT_instance = new Kind_0('GATE_SHUT', 2);
  Kind_CAUGHT_instance = new Kind_0('CAUGHT', 3);
  Kind_WEIGHT_instance = new Kind_0('WEIGHT', 4);
  Kind_BRIDGE_instance = new Kind_0('BRIDGE', 5);
  Kind_LEAP_instance = new Kind_0('LEAP', 6);
  Kind_LAND_instance = new Kind_0('LAND', 7);
  Kind_FOG_instance = new Kind_0('FOG', 8);
  Kind_DECOY_instance = new Kind_0('DECOY', 9);
  Kind_NOPE_instance = new Kind_0('NOPE', 10);
}
var Kind_LIGHT_instance;
var Kind_GATE_OPEN_instance;
var Kind_GATE_SHUT_instance;
var Kind_CAUGHT_instance;
var Kind_WEIGHT_instance;
var Kind_BRIDGE_instance;
var Kind_LEAP_instance;
var Kind_LAND_instance;
var Kind_FOG_instance;
var Kind_DECOY_instance;
var Kind_NOPE_instance;
function Kind_0(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Kind_LIGHT_getInstance() {
  static_init_2();
  return Kind_LIGHT_instance;
}
function Kind_GATE_OPEN_getInstance() {
  static_init_2();
  return Kind_GATE_OPEN_instance;
}
function Kind_GATE_SHUT_getInstance() {
  static_init_2();
  return Kind_GATE_SHUT_instance;
}
function Kind_CAUGHT_getInstance() {
  static_init_2();
  return Kind_CAUGHT_instance;
}
function Kind_WEIGHT_getInstance() {
  static_init_2();
  return Kind_WEIGHT_instance;
}
function Kind_BRIDGE_getInstance() {
  static_init_2();
  return Kind_BRIDGE_instance;
}
function Kind_LEAP_getInstance() {
  static_init_2();
  return Kind_LEAP_instance;
}
function Kind_LAND_getInstance() {
  static_init_2();
  return Kind_LAND_instance;
}
function Kind_FOG_getInstance() {
  static_init_2();
  return Kind_FOG_instance;
}
function Kind_DECOY_getInstance() {
  static_init_2();
  return Kind_DECOY_instance;
}
function Kind_NOPE_getInstance() {
  static_init_2();
  return Kind_NOPE_instance;
}
function Event(kind, who, x, y) {
  this.dg_1 = kind;
  this.eg_1 = who;
  this.fg_1 = x;
  this.gg_1 = y;
}
protoOf(Event).toString = function () {
  return 'Event(kind=' + this.dg_1.toString() + ', who=' + this.eg_1 + ', x=' + this.fg_1 + ', y=' + this.gg_1 + ')';
};
protoOf(Event).hashCode = function () {
  var result = this.dg_1.hashCode();
  result = imul_0(result, 31) + this.eg_1 | 0;
  result = imul_0(result, 31) + this.fg_1 | 0;
  result = imul_0(result, 31) + this.gg_1 | 0;
  return result;
};
protoOf(Event).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Event))
    return false;
  if (!this.dg_1.equals(other.dg_1))
    return false;
  if (!(this.eg_1 === other.eg_1))
    return false;
  if (!(this.fg_1 === other.fg_1))
    return false;
  if (!(this.gg_1 === other.gg_1))
    return false;
  return true;
};
var static_init_called_3;
function static_init_3() {
  if (static_init_called_3)
    return Unit_instance;
  static_init_called_3 = true;
  Place_TITLE_instance = new Place('TITLE', 0);
  Place_WATCH_instance = new Place('WATCH', 1);
  Place_KEEP_instance = new Place('KEEP', 2);
  Place_SIDES_instance = new Place('SIDES', 3);
  Place_GAME_instance = new Place('GAME', 4);
  Place_END_instance = new Place('END', 5);
}
var Place_TITLE_instance;
var Place_WATCH_instance;
var Place_KEEP_instance;
var Place_SIDES_instance;
var Place_GAME_instance;
var Place_END_instance;
function Place(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function welcome($this, alone) {
  var gone = alone || !($this.tg_1 === Companion_instance_18.nh());
  if (gone)
    $this.pg_1 = null;
  if (gone || $this.ah_1) {
    var tmp = $this;
    var tmp0_safe_receiver = $this.pg_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qh_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.ff_1;
    tmp.rg_1 = tmp2_elvis_lhs == null ? rooftop($this) : tmp2_elvis_lhs;
  }
  $this.ah_1 = false;
  $this.bh_1 = false;
  $this.tg_1 = Companion_instance_18.nh();
}
function skip($this) {
  var g = $this.lg_1;
  if ($this.dh_1.equals(Place_END_getInstance()))
    if ($this.hj()) {
      $this.gj();
    } else {
      $this.fj();
    }
   else if (!$this.dh_1.equals(Place_GAME_getInstance()) || g == null) {
    $this.fj();
  } else if (g.ej()) {
    $this.dj();
  } else if (g.cj()) {
    g.bj();
  } else if (g.aj()) {
    g.zi();
  } else {
    g.yi();
  }
}
function gameTick($this) {
  var tmp0_elvis_lhs = $this.lg_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var g = tmp;
  if (!$this.dh_1.equals(Place_GAME_getInstance()))
    return Unit_instance;
  g.ij();
  if (g.bi_1.equals(Phase_END_getInstance()) && g.ej()) {
    $this.ig_1.zj();
    $this.dj();
  } else if (g.bi_1.equals(Phase_SHOW_getInstance()) && !($this.og_1 === g)) {
    $this.og_1 = g;
    $this.mg_1 = $this.jg_1.yj(g.vj(), $this.kg_1.wj(g.vj().if_1));
    $this.ng_1 = 0;
    $this.ah_1 = true;
    if (ensureNotNull($this.mg_1).lj() === 9)
      $this.bh_1 = true;
  } else if (g.bi_1.equals(Phase_END_getInstance())) {
    $this.ng_1 = 0;
    $this.ig_1.uj(ensureNotNull($this.mg_1).lj());
    $this.dh_1 = Place_END_getInstance();
    $this.wg_1 = 0;
  } else if (g.kj() && deserted($this, 90)) {
    $this.jj(true);
  }
}
function _get_own__e6eea3($this) {
  return !$this.kg_1.ak() && window.matchMedia('(pointer: coarse) and ((max-width: 600px) or (max-height: 600px))').matches;
}
function _get_quiet__c6dzoj($this) {
  var tmp;
  if ($this.dh_1.equals(Place_END_getInstance())) {
    var tmp0 = $this.hg_1.ik_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = $this.wg_1;
    tmp = Math.min(tmp0, b);
  } else {
    tmp = $this.hg_1.ik_1;
  }
  return tmp;
}
function deserted($this, seconds) {
  return !_get_own__e6eea3($this) && _get_quiet__c6dzoj($this) >= imul_0(seconds, 60);
}
function steer($this) {
  var turn;
  switch ($this.hg_1.ck_1) {
    case 1:
    case 2:
    case 16:
      turn = 1;
      break;
    case 8:
    case 9:
    case 10:
      turn = -1;
      break;
    default:
      turn = 0;
      break;
  }
  var fresh = !(turn === 0) && !$this.gh_1;
  $this.gh_1 = !(turn === 0);
  return fresh ? turn : 0;
}
function backdropTick($this) {
  if (!$this.vg_1.wk()) {
    // Inline function 'kotlin.repeat' call
    var times = $this.dh_1.equals(Place_TITLE_getInstance()) ? 3 : 1;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!$this.vg_1.wk()) {
          $this.vg_1.vk();
        }
      }
       while (inductionVariable < times);
    if ($this.dh_1.equals(Place_WATCH_getInstance()) && $this.xg_1) {
      $this.ig_1.yk($this.vg_1.xk());
    }
  } else {
    $this.wg_1 = $this.wg_1 + 1 | 0;
    if ($this.wg_1 > 45) {
      if ($this.dh_1.equals(Place_TITLE_getInstance()) && $this.yg_1 < $this.ug_1.qh_1.hf_1.k())
        return build($this, $this.yg_1 + 1 | 0);
      if ($this.dh_1.equals(Place_WATCH_getInstance()) && $this.xg_1 && $this.ug_1 === $this.pg_1)
        return $this.pk();
      if ($this.pg_1 == null && ($this.dh_1.equals(Place_WATCH_getInstance()) || !($this.tg_1 === Companion_instance_18.nh()))) {
        $this.jj(true);
      } else {
        rest($this, $this.dh_1.equals(Place_TITLE_getInstance()) ? Place_WATCH_getInstance() : Place_TITLE_getInstance());
      }
    }
  }
}
function rest($this, at, run, asked) {
  var tmp;
  if (run === VOID) {
    var tmp0_elvis_lhs = $this.pg_1;
    tmp = tmp0_elvis_lhs == null ? favorite($this) : tmp0_elvis_lhs;
  } else {
    tmp = run;
  }
  run = tmp;
  asked = asked === VOID ? false : asked;
  $this.dh_1 = at;
  $this.wg_1 = 0;
  $this.ug_1 = run;
  $this.xg_1 = asked;
  if (at.equals(Place_TITLE_getInstance())) {
    build($this, 1);
  } else
    $this.vg_1 = new Reel(get_MAPS().j($this.rg_1), run.qh_1.hf_1);
}
function build($this, crew) {
  $this.yg_1 = crew;
  $this.wg_1 = 0;
  $this.vg_1 = new Reel(get_MAPS().j($this.rg_1), take($this.ug_1.qh_1.hf_1, crew));
}
function favorite($this) {
  var tmp0_elvis_lhs = firstOrNull($this.jg_1.zk($this.rg_1));
  return tmp0_elvis_lhs == null ? proof($this) : tmp0_elvis_lhs;
}
function proof($this) {
  return ensureNotNull(Companion_instance_18.al(get_PROOFS().j($this.rg_1)));
}
function fromLink($this) {
  var tmp0_elvis_lhs = Companion_instance_18.al(drop_0(window.location.hash, 1));
  var tmp;
  if (tmp0_elvis_lhs == null) {
    var tmp_0;
    try {
      var tmp_1 = Companion_instance_18;
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$0 = decodeURIComponent(drop_0(window.location.hash, 1));
      tmp_0 = tmp_1.al(tmp$ret$0);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_0 = tmp_2;
    }
    tmp = tmp_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function rooftop($this) {
  var tmp0_elvis_lhs = $this.kg_1.bl();
  var tmp;
  if (tmp0_elvis_lhs == null) {
    var tmp_0;
    if (!$this.kg_1.cl()) {
      tmp_0 = 0;
    } else {
      // Inline function 'kotlin.let' call
      var it = new Date();
      var tmp$ret$0 = Date.UTC(it.getFullYear(), it.getMonth(), it.getDate());
      tmp_0 = numberToInt(tmp$ret$0 / 86400000) % get_MAPS().k() | 0;
    }
    tmp = tmp_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function Companion_17() {
  this.dl_1 = 90;
  this.el_1 = 60;
  this.fl_1 = 10;
  this.gl_1 = 30;
  this.hl_1 = 180;
  this.il_1 = 45;
  this.jl_1 = 3;
  this.kl_1 = 240;
  this.ll_1 = 45;
}
var Companion_instance_17;
function Companion_getInstance_17() {
  return Companion_instance_17;
}
function App$onBack$lambda() {
  return Unit_instance;
}
function App$onTurn$lambda(it) {
  return Unit_instance;
}
function App$onPress$lambda() {
  return Unit_instance;
}
function App$lambda(this$0) {
  return function (it) {
    var tmp0_safe_receiver = fromLink(this$0);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this$0.sg_1 = false;
      this$0.pg_1 = tmp0_safe_receiver;
      this$0.rg_1 = tmp0_safe_receiver.qh_1.ff_1;
      this$0.lg_1 = null;
      rest(this$0, Place_WATCH_getInstance(), VOID, true);
    }
    return Unit_instance;
  };
}
function Place_TITLE_getInstance() {
  static_init_3();
  return Place_TITLE_instance;
}
function Place_WATCH_getInstance() {
  static_init_3();
  return Place_WATCH_instance;
}
function Place_KEEP_getInstance() {
  static_init_3();
  return Place_KEEP_instance;
}
function Place_SIDES_getInstance() {
  static_init_3();
  return Place_SIDES_instance;
}
function Place_GAME_getInstance() {
  static_init_3();
  return Place_GAME_instance;
}
function Place_END_getInstance() {
  static_init_3();
  return Place_END_instance;
}
function App() {
  this.hg_1 = new Input();
  this.ig_1 = Sound_init_$Create$();
  this.jg_1 = new Board();
  this.kg_1 = new Booth();
  this.lg_1 = null;
  this.mg_1 = null;
  this.ng_1 = 0;
  this.og_1 = null;
  this.pg_1 = fromLink(this);
  this.qg_1 = Companion_instance_20.pl();
  var tmp = this;
  var tmp0_safe_receiver = this.pg_1;
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qh_1;
  var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.ff_1;
  tmp.rg_1 = tmp2_elvis_lhs == null ? rooftop(this) : tmp2_elvis_lhs;
  this.sg_1 = (this.pg_1 == null && window.location.hash.length > 1);
  this.tg_1 = Companion_instance_18.nh();
  var tmp_0 = this;
  var tmp0_elvis_lhs = this.pg_1;
  tmp_0.ug_1 = tmp0_elvis_lhs == null ? favorite(this) : tmp0_elvis_lhs;
  this.vg_1 = new Reel(get_MAPS().j(this.rg_1), this.ug_1.qh_1.hf_1);
  this.wg_1 = 0;
  this.xg_1 = !(this.pg_1 == null);
  this.yg_1 = 0;
  this.zg_1 = 0;
  this.ah_1 = false;
  this.bh_1 = false;
  this.ch_1 = null;
  this.dh_1 = !(this.pg_1 == null) ? Place_WATCH_getInstance() : Place_TITLE_getInstance();
  this.eh_1 = 1;
  this.fh_1 = false;
  this.gh_1 = false;
  var tmp_1 = this;
  tmp_1.hh_1 = App$onBack$lambda;
  var tmp_2 = this;
  tmp_2.ih_1 = App$onTurn$lambda;
  var tmp_3 = this;
  tmp_3.jh_1 = App$onPress$lambda;
  this.kh_1 = 0;
  if (this.dh_1.equals(Place_TITLE_getInstance())) {
    build(this, 1);
  }
  var tmp_4 = window;
  tmp_4.addEventListener('hashchange', App$lambda(this));
}
protoOf(App).ql = function () {
  return this.dh_1.equals(Place_KEEP_getInstance()) ? this.pg_1 : this.mg_1;
};
protoOf(App).rl = function (run) {
  return run === this.pg_1 ? this.qg_1 : run.sh_1;
};
protoOf(App).sl = function () {
  return this.ug_1.oh_1 === get_PROOFS().j(this.rg_1);
};
protoOf(App).tl = function () {
  return Crews_getInstance().xa(this.zg_1);
};
protoOf(App).xk = function () {
  var tmp0_safe_receiver = this.lg_1;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.xk();
  return tmp1_elvis_lhs == null ? this.vg_1.xk() : tmp1_elvis_lhs;
};
protoOf(App).ul = function () {
  return coerceAtMost_0(this.wg_1 / 240, 1.0);
};
protoOf(App).vl = function (to) {
  var tmp = this;
  // Inline function 'kotlin.mod' call
  var other = get_MAPS().k();
  var r = to % other | 0;
  tmp.rg_1 = r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0;
  var tmp_0 = this;
  var tmp0_safe_receiver = this.pg_1;
  var tmp_1;
  if (tmp0_safe_receiver == null) {
    tmp_1 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_2;
    if (tmp0_safe_receiver.qh_1.ff_1 === this.rg_1) {
      tmp_2 = tmp0_safe_receiver;
    } else {
      tmp_2 = null;
    }
    tmp_1 = tmp_2;
  }
  tmp_0.pg_1 = tmp_1;
  rest(this, Place_TITLE_getInstance());
};
protoOf(App).fj = function () {
  this.sg_1 = false;
  if (this.kg_1.wl() && !this.dh_1.equals(Place_SIDES_getInstance()) && !this.ah_1) {
    this.lg_1 = null;
    this.dh_1 = Place_SIDES_getInstance();
    this.wg_1 = 0;
    return Unit_instance;
  }
  this.ig_1.zj();
  this.dh_1 = Place_GAME_getInstance();
  if (this.ah_1) {
    this.dj();
  } else {
    this.zg_1 = Default_getInstance().t8(Crews_getInstance().wa_1);
    this.lg_1 = new Game(null, 0, 0, this.hg_1, this.ig_1, VOID, true);
  }
};
protoOf(App).dj = function () {
  var tmp = this;
  var tmp0_safe_receiver = this.pg_1;
  var tmp_0;
  if (tmp0_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_1;
    if (tmp0_safe_receiver.qh_1.ff_1 === this.rg_1) {
      tmp_1 = tmp0_safe_receiver;
    } else {
      tmp_1 = null;
    }
    tmp_0 = tmp_1;
  }
  var tmp1_elvis_lhs = tmp_0;
  tmp.ch_1 = tmp1_elvis_lhs == null ? firstOrNull(this.jg_1.zk(this.rg_1)) : tmp1_elvis_lhs;
  this.lg_1 = new Game(this.rg_1, this.zg_1, this.kg_1.wl() ? this.eh_1 : 0, this.hg_1, this.ig_1, !this.ah_1, !this.bh_1);
};
protoOf(App).xl = function () {
  return this.kg_1.bl() == null;
};
protoOf(App).hj = function () {
  var tmp;
  if (this.xl()) {
    var tmp0_safe_receiver = this.mg_1;
    tmp = (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.lj()) === 9;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(App).gj = function () {
  this.rg_1 = (this.rg_1 + 1 | 0) % get_MAPS().k() | 0;
  this.pg_1 = null;
  this.ig_1.zj();
  this.dh_1 = Place_GAME_getInstance();
  this.dj();
};
protoOf(App).yl = function () {
  return this.dh_1.equals(Place_TITLE_getInstance()) || this.dh_1.equals(Place_WATCH_getInstance());
};
protoOf(App).jj = function (alone) {
  this.lg_1 = null;
  welcome(this, alone);
  rest(this, Place_TITLE_getInstance());
};
protoOf(App).zl = function (alone, $super) {
  alone = alone === VOID ? false : alone;
  var tmp;
  if ($super === VOID) {
    this.jj(alone);
    tmp = Unit_instance;
  } else {
    tmp = $super.jj.call(this, alone);
  }
  return tmp;
};
protoOf(App).am = function () {
  welcome(this, false);
  this.fj();
};
protoOf(App).bm = function () {
  this.lg_1 = null;
  rest(this, Place_WATCH_getInstance(), proof(this), true);
};
protoOf(App).pk = function () {
  if (this.pg_1 == null)
    return Unit_instance;
  this.lg_1 = null;
  this.dh_1 = Place_KEEP_getInstance();
  this.wg_1 = 0;
};
protoOf(App).cm = function () {
  var tmp0_elvis_lhs = this.mg_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var r = tmp;
  this.jg_1.dm(r);
  this.zg_1 = Default_getInstance().t8(Crews_getInstance().wa_1);
  this.mg_1 = this.jg_1.em(new Replay(r.qh_1.ff_1, this.zg_1, r.qh_1.hf_1, r.qh_1.if_1), r.sh_1, plus(r.rh_1, r.oh_1));
};
protoOf(App).s2 = function () {
  this.jg_1.s2();
  this.mg_1 = null;
  this.jj(true);
};
protoOf(App).ij = function () {
  this.hg_1.fm();
  if (this.fh_1)
    return Unit_instance;
  if (this.hg_1.gk_1)
    return this.hh_1();
  if (this.hg_1.fk_1)
    return skip(this);
  var tmp;
  if (!(this.mg_1 == null) && !this.dh_1.equals(Place_END_getInstance())) {
    this.ng_1 = this.ng_1 + 1 | 0;
    tmp = this.ng_1 > 10800;
  } else {
    tmp = false;
  }
  if (tmp)
    this.mg_1 = null;
  switch (this.dh_1.w1_1) {
    case 0:
    case 1:
      var turn = steer(this);
      if (this.hg_1.ek_1) {
        this.fj();
      } else if (!(turn === 0) && this.kg_1.bl() == null) {
        this.vl(this.rg_1 + turn | 0);
      } else {
        backdropTick(this);
      }

      break;
    case 3:
      if (!(steer(this) === 0)) {
        this.eh_1 = 3 - this.eh_1 | 0;
        this.wg_1 = 0;
      }

      if (this.hg_1.ek_1) {
        this.fj();
      } else {
        this.wg_1 = this.wg_1 + 1 | 0;
        if (this.wg_1 > 1800) {
          this.jj(true);
        }
      }

      break;
    case 2:
      break;
    case 4:
      // Inline function 'kotlin.repeat' call

      var times = ensureNotNull(this.lg_1).gm();
      var inductionVariable = 0;
      if (inductionVariable < times)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          gameTick(this);
        }
         while (inductionVariable < times);
      break;
    case 5:
      this.wg_1 = this.wg_1 + 1 | 0;
      if (deserted(this, 60))
        return this.jj(true);
      var turn_0 = steer(this);
      if (!(turn_0 === 0) && this.ul() >= 1) {
        this.ih_1(turn_0);
        this.wg_1 = 240;
      }

      var sure = this.hg_1.ek_1 && this.ul() >= 1 && this.kh_1 >= 45;
      this.kh_1 = this.hg_1.ek_1 ? 0 : this.kh_1 + 1 | 0;
      if (sure)
        this.jh_1();
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
};
protoOf(App).hm = function () {
  var tmp;
  if (_get_own__e6eea3(this) || this.fh_1) {
    return null;
  } else {
    var tmp_0;
    if (this.dh_1.equals(Place_GAME_getInstance())) {
      var tmp0_safe_receiver = this.lg_1;
      tmp_0 = (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kj()) === true;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = 90;
    } else {
      if (this.dh_1.equals(Place_END_getInstance())) {
        tmp = 60;
      } else {
        return null;
      }
    }
  }
  var limit = tmp;
  // Inline function 'kotlin.takeIf' call
  var this_0 = limit - (_get_quiet__c6dzoj(this) / 60 | 0) | 0;
  var tmp_1;
  if (this_0 <= 10) {
    tmp_1 = this_0;
  } else {
    tmp_1 = null;
  }
  return tmp_1;
};
function get_ORDER() {
  _init_properties_Board_kt__58e644();
  return ORDER;
}
var ORDER;
function _get_score__bi2ydd($this) {
  var tmp0 = $this.th_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('score', 1, tmp, Entry$_get_score_$ref_vkd6jo(), null);
  return tmp0.p1();
}
function Entry$score$delegate$lambda(this$0) {
  return function () {
    var end = Companion_instance_16.xc(get_MAPS().j(this$0.qh_1.ff_1), this$0.qh_1.hf_1);
    return to(end.pc(), end.pc() === 0 ? 0 : 539 - end.oc() | 0);
  };
}
function Entry$_get_score_$ref_vkd6jo() {
  return constructCallableReference(function (p0) {
    return _get_score__bi2ydd(p0);
  }, 1, 0, 0);
}
function Entry_0(code, day, replay, before, cause) {
  before = before === VOID ? emptyList() : before;
  cause = cause === VOID ? null : cause;
  this.oh_1 = code;
  this.ph_1 = day;
  this.qh_1 = replay;
  this.rh_1 = before;
  this.sh_1 = cause;
  var tmp = this;
  tmp.th_1 = lazy(Entry$score$delegate$lambda(this));
}
protoOf(Entry_0).lj = function () {
  return _get_score__bi2ydd(this).e8_1;
};
protoOf(Entry_0).im = function () {
  return _get_score__bi2ydd(this).f8_1;
};
protoOf(Entry_0).jm = function () {
  return Crews_getInstance().xa(this.qh_1.gf_1);
};
protoOf(Entry_0).km = function () {
  var tmp0_safe_receiver = this.sh_1;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if (tmp0_safe_receiver.lm_1 === 'for') {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp1_safe_receiver = tmp;
  return tmp1_safe_receiver == null ? null : tmp1_safe_receiver.mm_1;
};
protoOf(Entry_0).nm = function (other) {
  return get_ORDER().compare(this, other) < 0;
};
function two($this, n) {
  return padStart(n.toString(), 2, _Char___init__impl__6a9atx(48));
}
function quoted($this, text) {
  return '"' + replace(text, '"', '""') + '"';
}
function save($this) {
  $l$loop: while (true) {
    var tmp;
    var tmp_0 = Store_getInstance();
    var tmp_1 = $this.xj_1;
    if (!tmp_0.pm('nine.board', joinToString_0(tmp_1, '\n', VOID, VOID, VOID, VOID, Board$save$lambda))) {
      tmp = $this.xj_1.k() > 500;
    } else {
      tmp = false;
    }
    if (!tmp) {
      break $l$loop;
    }
    $this.xj_1.x2(0);
  }
}
function load($this) {
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = Store_getInstance().qm('nine.board');
  var tmp$ret$0 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = lines(tmp$ret$0);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp$ret$5;
    $l$block: {
      // Inline function 'kotlin.takeIf' call
      var this_0 = split(element, [' ']);
      var tmp;
      if (this_0.k() >= 2) {
        tmp = this_0;
      } else {
        tmp = null;
      }
      var tmp0_elvis_lhs_0 = tmp;
      var tmp_0;
      if (tmp0_elvis_lhs_0 == null) {
        tmp$ret$5 = null;
        break $l$block;
      } else {
        tmp_0 = tmp0_elvis_lhs_0;
      }
      var parts = tmp_0;
      // Inline function 'kotlin.collections.partition' call
      var this_1 = drop(parts, 2);
      var first = ArrayList_init_$Create$();
      var second = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = this_1.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        if (contains_0(element_0, _Char___init__impl__6a9atx(61))) {
          first.f(element_0);
        } else {
          second.f(element_0);
        }
      }
      var _destruct__k2r9zo = new Pair(first, second);
      var cause = _destruct__k2r9zo.y7();
      var before = _destruct__k2r9zo.z7();
      var tmp_1 = Companion_instance_18;
      var tmp_2 = parts.j(1);
      var tmp_3 = parts.j(0);
      var tmp1_safe_receiver = firstOrNull(cause);
      var tmp_4;
      if (tmp1_safe_receiver == null) {
        tmp_4 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_4 = Companion_instance_20.af(tmp1_safe_receiver);
      }
      tmp$ret$5 = tmp_1.rm(tmp_2, tmp_3, before, tmp_4);
    }
    var tmp0_safe_receiver = tmp$ret$5;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.f(tmp0_safe_receiver);
    }
  }
  return destination;
}
function Companion_18() {
  this.lh_1 = 'nine.board';
  this.mh_1 = 500;
}
protoOf(Companion_18).rm = function (code, day, before, cause) {
  var tmp0_safe_receiver = Companion_getInstance_14().af(code);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    var containsUpper = get_MAPS().k() - 1 | 0;
    var containsArg = tmp0_safe_receiver.ff_1;
    if (0 <= containsArg ? containsArg <= containsUpper : false) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp1_safe_receiver = tmp;
  var tmp_1;
  if (tmp1_safe_receiver == null) {
    tmp_1 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_1 = new Entry_0(code, day, tmp1_safe_receiver, before, cause);
  }
  return tmp_1;
};
protoOf(Companion_18).al = function (code, day, before, cause, $super) {
  day = day === VOID ? '' : day;
  before = before === VOID ? emptyList() : before;
  cause = cause === VOID ? null : cause;
  return $super === VOID ? this.rm(code, day, before, cause) : $super.rm.call(this, code, day, before, cause);
};
protoOf(Companion_18).nh = function () {
  // Inline function 'kotlin.let' call
  var d = new Date();
  return '' + d.getFullYear() + '-' + two(Companion_instance_18, d.getMonth() + 1 | 0) + '-' + two(Companion_instance_18, d.getDate());
};
var Companion_instance_18;
function Companion_getInstance_18() {
  return Companion_instance_18;
}
function Board$lambda(this$0) {
  return function (it) {
    // Inline function 'kotlin.collections.associateBy' call
    var this_0 = this$0.xj_1;
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap_init_$Create$_0(capacity);
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp$ret$2 = element.oh_1;
      destination.o3(tmp$ret$2, element);
    }
    var known = destination;
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (it.key == 'nine.board') {
      var tmp_0 = this$0;
      // Inline function 'kotlin.collections.map' call
      var this_1 = load(this$0);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_0 = this_1.g();
      while (_iterator__ex2g4s_0.h()) {
        var item = _iterator__ex2g4s_0.i();
        var tmp0_elvis_lhs = known.s1(item.oh_1);
        var tmp$ret$6 = tmp0_elvis_lhs == null ? item : tmp0_elvis_lhs;
        destination_0.f(tmp$ret$6);
      }
      tmp_0.xj_1 = toMutableList(destination_0);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function Board$table$lambda(this$0) {
  return function (it) {
    var tmp = get_MAPS().j(it.qh_1.ff_1).ab_1;
    var tmp_0 = it.jm();
    // Inline function 'kotlin.text.orEmpty' call
    var tmp0_elvis_lhs = it.km();
    var tmp$ret$0 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
    return it.ph_1 + ',' + tmp + ',' + tmp_0 + ',' + quoted(this$0, tmp$ret$0) + ',' + it.lj() + ',' + seconds(it.im()) + ',' + it.oh_1 + ',' + joinToString_0(it.rh_1, ' ') + '\n';
  };
}
function Board$save$lambda(it) {
  var tmp = plus_0(listOf_0([it.ph_1, it.oh_1]), it.rh_1);
  var tmp0_safe_receiver = it.sh_1;
  return joinToString_0(plus_0(tmp, listOfNotNull(tmp0_safe_receiver == null ? null : tmp0_safe_receiver.jf())), ' ');
}
function Board() {
  this.xj_1 = toMutableList(load(this));
  var tmp = window;
  tmp.addEventListener('storage', Board$lambda(this));
}
protoOf(Board).k = function () {
  return this.xj_1.k();
};
protoOf(Board).zk = function (map) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.xj_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.qh_1.ff_1 === map && element.lj() > 0) {
      destination.f(element);
    }
  }
  var here = destination;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = here.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    if (element_0.ph_1 === Companion_instance_18.nh()) {
      destination_0.f(element_0);
    }
  }
  // Inline function 'kotlin.collections.ifEmpty' call
  var tmp;
  if (destination_0.l()) {
    tmp = here;
  } else {
    tmp = destination_0;
  }
  var tmp$ret$6 = tmp;
  return sortedWith(tmp$ret$6, get_ORDER());
};
protoOf(Board).sm = function (team) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.xj_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.ph_1 === Companion_instance_18.nh() && element.km() === team) {
      destination.f(element);
    }
  }
  // Inline function 'kotlin.collections.groupBy' call
  // Inline function 'kotlin.collections.groupByTo' call
  var destination_0 = LinkedHashMap_init_$Create$();
  var _iterator__ex2g4s_0 = destination.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    var key = to(element_0.qh_1.gf_1, element_0.qh_1.ff_1);
    // Inline function 'kotlin.collections.getOrPut' call
    var value = destination_0.s1(key);
    var tmp;
    if (value == null) {
      var answer = ArrayList_init_$Create$();
      destination_0.o3(key, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var list = tmp;
    list.f(element_0);
  }
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s_1 = destination_0.t1().g();
  while (_iterator__ex2g4s_1.h()) {
    var element_1 = _iterator__ex2g4s_1.i();
    var tmp_0 = sum;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = element_1.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var maxValue = iterator.i().lj();
    while (iterator.h()) {
      var v = iterator.i().lj();
      if (compareTo(maxValue, v) < 0) {
        maxValue = v;
      }
    }
    sum = tmp_0 + maxValue | 0;
  }
  return sum;
};
protoOf(Board).em = function (replay, cause, before) {
  var e = new Entry_0(replay.jf(), Companion_instance_18.nh(), replay, before, cause);
  // Inline function 'kotlin.collections.plusAssign' call
  this.xj_1.f(e);
  save(this);
  return e;
};
protoOf(Board).yj = function (replay, cause, before, $super) {
  before = before === VOID ? emptyList() : before;
  return $super === VOID ? this.em(replay, cause, before) : $super.em.call(this, replay, cause, before);
};
protoOf(Board).dm = function (e) {
  // Inline function 'kotlin.collections.minusAssign' call
  this.xj_1.p2(e);
  save(this);
};
protoOf(Board).s2 = function () {
  this.xj_1.s2();
  save(this);
};
protoOf(Board).tm = function () {
  var tmp = this.xj_1;
  return 'day,rooftop,crew,played for,lanterns,time left (s),run,run before a new name\n' + joinToString_0(tmp, '', VOID, VOID, VOID, VOID, Board$table$lambda(this));
};
function seconds(ticks) {
  _init_properties_Board_kt__58e644();
  // Inline function 'kotlin.js.asDynamic' call
  var tmp = (ticks / 60).toFixed(1);
  return (!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : THROW_CCE();
}
function ORDER$lambda(it) {
  _init_properties_Board_kt__58e644();
  return -it.lj() | 0;
}
function ORDER$lambda_0(it) {
  _init_properties_Board_kt__58e644();
  return -it.im() | 0;
}
var properties_initialized_Board_kt_mlrjrq;
function _init_properties_Board_kt__58e644() {
  if (!properties_initialized_Board_kt_mlrjrq) {
    properties_initialized_Board_kt_mlrjrq = true;
    var tmp = ORDER$lambda;
    ORDER = compareBy([tmp, ORDER$lambda_0]);
  }
}
function Companion_19() {
  this.um_1 = 'nine.map';
  this.vm_1 = 'nine.daily';
  this.wm_1 = 'nine.event';
  this.xm_1 = 'nine.side';
  this.ym_1 = 'nine.lock';
}
var Companion_instance_19;
function Companion_getInstance_19() {
  return Companion_instance_19;
}
function Booth() {
}
protoOf(Booth).zm = function (value) {
  var tmp = Store_getInstance();
  tmp.an('nine.map', value == null ? null : value.toString());
};
protoOf(Booth).bl = function () {
  var tmp0_safe_receiver = Store_getInstance().qm('nine.map');
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : toIntOrNull(tmp0_safe_receiver);
  var tmp;
  if (tmp1_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if (0 <= tmp1_safe_receiver ? tmp1_safe_receiver <= (get_MAPS().k() - 1 | 0) : false) {
      tmp_0 = tmp1_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  return tmp;
};
protoOf(Booth).bn = function (value) {
  Store_getInstance().an('nine.daily', value ? 'on' : null);
};
protoOf(Booth).cl = function () {
  return !(Store_getInstance().qm('nine.daily') == null);
};
protoOf(Booth).cn = function (value) {
  var tmp = Store_getInstance();
  // Inline function 'kotlin.text.trim' call
  // Inline function 'kotlin.text.ifEmpty' call
  var this_0 = toString_1(trim(isCharSequence(value) ? value : THROW_CCE()));
  var tmp_0;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(this_0) === 0) {
    tmp_0 = null;
  } else {
    tmp_0 = this_0;
  }
  var tmp$ret$1 = tmp_0;
  tmp.an('nine.event', tmp$ret$1);
};
protoOf(Booth).dn = function () {
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = Store_getInstance().qm('nine.event');
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
};
protoOf(Booth).en = function (value) {
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = value.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var tmp = Store_getInstance();
    var tmp_0 = 'nine.side' + i;
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.ifEmpty' call
    var this_0 = toString_1(trim(isCharSequence(item) ? item : THROW_CCE()));
    var tmp_1;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_0) === 0) {
      tmp_1 = null;
    } else {
      tmp_1 = this_0;
    }
    var tmp$ret$3 = tmp_1;
    tmp.an(tmp_0, tmp$ret$3);
  }
  return Unit_instance;
};
protoOf(Booth).fn = function () {
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(2);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 2)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.text.orEmpty' call
      var tmp0_elvis_lhs = Store_getInstance().qm('nine.side' + index);
      var tmp$ret$4 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
      list.f(tmp$ret$4);
    }
     while (inductionVariable < 2);
  return list;
};
protoOf(Booth).gn = function (value) {
  var tmp = Store_getInstance();
  // Inline function 'kotlin.text.trim' call
  // Inline function 'kotlin.text.ifEmpty' call
  var this_0 = toString_1(trim(isCharSequence(value) ? value : THROW_CCE()));
  var tmp_0;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(this_0) === 0) {
    tmp_0 = null;
  } else {
    tmp_0 = this_0;
  }
  var tmp$ret$1 = tmp_0;
  tmp.an('nine.lock', tmp$ret$1);
};
protoOf(Booth).hn = function () {
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = Store_getInstance().qm('nine.lock');
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
};
protoOf(Booth).ak = function () {
  var tmp;
  var tmp_0;
  var tmp_1;
  if (!(this.bl() == null) || this.cl()) {
    tmp_1 = true;
  } else {
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = this.hn();
    tmp_1 = charSequenceLength(this_0) > 0;
  }
  if (tmp_1) {
    tmp_0 = true;
  } else {
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_1 = this.dn();
    tmp_0 = charSequenceLength(this_1) > 0;
  }
  if (tmp_0) {
    tmp = true;
  } else {
    tmp = this.wl();
  }
  return tmp;
};
protoOf(Booth).wl = function () {
  var tmp0 = this.fn();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.text.isNotEmpty' call
      if (!(charSequenceLength(element) > 0)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(Booth).wj = function (side) {
  var tmp;
  if (side > 0) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = new Cause('for', this.fn().j(side - 1 | 0));
    var tmp_0;
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_1 = this_0.mm_1;
    if (charSequenceLength(this_1) > 0) {
      tmp_0 = this_0;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  } else {
    // Inline function 'kotlin.takeIf' call
    var this_2 = new Cause('at', this.dn());
    var tmp_1;
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_3 = this.dn();
    if (charSequenceLength(this_3) > 0) {
      tmp_1 = this_2;
    } else {
      tmp_1 = null;
    }
    tmp = tmp_1;
  }
  return tmp;
};
function Companion_20() {
  this.ml_1 = 'for';
  this.nl_1 = 'at';
  this.ol_1 = 28;
}
protoOf(Companion_20).af = function (text) {
  var tmp = substringBefore(text, _Char___init__impl__6a9atx(61));
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp$ret$0 = decodeURIComponent(substringAfter(text, _Char___init__impl__6a9atx(61)));
  return new Cause(tmp, tmp$ret$0);
};
protoOf(Companion_20).pl = function () {
  var given = new URLSearchParams(window.location.search);
  var tmp0 = listOf_0(['for', 'at']);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = given.get(element);
      var tmp0_safe_receiver = (tmp == null ? true : typeof tmp === 'string') ? tmp : THROW_CCE();
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.text.trim' call
        tmp_0 = toString_1(trim(isCharSequence(tmp0_safe_receiver) ? tmp0_safe_receiver : THROW_CCE()));
      }
      var tmp1_safe_receiver = tmp_0;
      var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : take_0(tmp1_safe_receiver, 28);
      var tmp_1;
      if (tmp2_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.text.ifEmpty' call
        var tmp_2;
        // Inline function 'kotlin.text.isEmpty' call
        if (charSequenceLength(tmp2_safe_receiver) === 0) {
          tmp_2 = null;
        } else {
          tmp_2 = tmp2_safe_receiver;
        }
        tmp_1 = tmp_2;
      }
      var tmp3_safe_receiver = tmp_1;
      var tmp_3;
      if (tmp3_safe_receiver == null) {
        tmp_3 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_3 = new Cause(element, tmp3_safe_receiver);
      }
      var result = tmp_3;
      if (!(result == null)) {
        tmp$ret$0 = result;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
};
var Companion_instance_20;
function Companion_getInstance_20() {
  return Companion_instance_20;
}
function Cause(word, name) {
  this.lm_1 = word;
  this.mm_1 = name;
}
protoOf(Cause).toString = function () {
  return this.lm_1 + ' ' + this.mm_1;
};
protoOf(Cause).jf = function () {
  var tmp = this.lm_1 + '=';
  // Inline function 'kotlin.js.unsafeCast' call
  return tmp + encodeURIComponent(this.mm_1);
};
function Companion_21() {
  Companion_instance_21 = this;
  this.in_1 = 30;
  this.jn_1 = 180;
  this.kn_1 = 0.5;
  this.ln_1 = 2.5;
  this.mn_1 = 0.6666666666666666;
  this.nn_1 = listOf_0(['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/webm;codecs=vp9,opus', 'video/webm', 'video/mp4']);
  var tmp = this;
  var tmp0 = this.nn_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.js.asDynamic' call
      var maker = window.MediaRecorder;
      var tmp_0;
      if (maker != undefined) {
        var tmp_1 = maker.isTypeSupported(element);
        tmp_0 = (!(tmp_1 == null) ? typeof tmp_1 === 'boolean' : false) ? tmp_1 : THROW_CCE();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  tmp.on_1 = tmp$ret$0;
}
protoOf(Companion_21).pn = function () {
  return !(this.on_1 == null);
};
protoOf(Companion_21).qn = function (run, cause, stage, code, sound, done) {
  var tmp;
  try {
    var tmp0_safe_receiver = this.on_1;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = new Clip(new Poster(run, cause, stage, code, 0.6666666666666666), run.lj(), tmp0_safe_receiver, sound, done);
    }
    tmp = tmp_0;
  } catch ($p) {
    var tmp_1;
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      tmp_1 = null;
    } else {
      throw $p;
    }
    tmp = tmp_1;
  }
  return tmp;
};
var Companion_instance_21;
function Companion_getInstance_21() {
  if (Companion_instance_21 == null)
    new Companion_21();
  return Companion_instance_21;
}
function Clip$lambda($parts) {
  return function (e) {
    return $parts.push(e.data);
  };
}
function Clip$lambda_0($film, this$0, $parts) {
  return function () {
    var _iterator__ex2g4s = iterator($film.getTracks());
    while (_iterator__ex2g4s.h()) {
      var t_0 = _iterator__ex2g4s.i();
      t_0.stop();
    }
    var tmp;
    if (this$0.eo_1 >= 1) {
      var tmp_0 = ((p, t) => new Blob(p, {type: t}))($parts, substringBefore(this$0.tn_1, _Char___init__impl__6a9atx(59)));
      tmp = this$0.un_1(tmp_0 instanceof Blob ? tmp_0 : THROW_CCE());
    }
    return Unit_instance;
  };
}
function Clip(poster, lights, type, sound, done) {
  Companion_getInstance_21();
  this.rn_1 = poster;
  this.sn_1 = lights;
  this.tn_1 = type;
  this.un_1 = done;
  this.vn_1 = canvas(this.rn_1.ro_1, this.rn_1.so_1);
  this.wn_1 = pen(this.vn_1);
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = canvas(this.rn_1.ro_1, this.rn_1.so_1);
  this.rn_1.vo(pen(this_0));
  tmp.xn_1 = this_0;
  this.yn_1 = sound.wo();
  this.ao_1 = -1.0;
  this.bo_1 = -1.0;
  this.co_1 = 0;
  this.do_1 = false;
  this.eo_1 = 0.0;
  this.rn_1.xo(this.wn_1, 0);
  // Inline function 'kotlin.js.asDynamic' call
  var film = this.vn_1.captureStream(30);
  var tmp0_safe_receiver = this.yn_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    film.addTrack(tmp0_safe_receiver.yo().getAudioTracks()[0]);
  }
  var how = {};
  how.mimeType = this.tn_1;
  how.videoBitsPerSecond = 5000000;
  this.zn_1 = ((s, o) => new MediaRecorder(s, o))(film, how);
  var parts = [];
  this.zn_1.ondataavailable = Clip$lambda(parts);
  this.zn_1.onstop = Clip$lambda_0(film, this, parts);
}
protoOf(Clip).zo = function (time) {
  if (this.do_1)
    return false;
  if (this.bo_1 < 0)
    this.ao_1 = time + 2.5;
  else if (time - this.bo_1 > 0.5)
    this.ao_1 = this.ao_1 + (time - this.bo_1 - 1.0 / 30);
  if (time - this.bo_1 < 0.9 / 30)
    return false;
  if (time < this.ao_1) {
    this.bo_1 = time;
    return false;
  }
  if (this.zn_1.state == 'inactive') {
    this.zn_1.start();
  }
  this.bo_1 = time;
  var now = numberToInt((time - this.ao_1) * 60);
  while (this.co_1 < this.rn_1.uo_1 && this.co_1 < now) {
    this.co_1 = this.co_1 + 1 | 0;
    var tmp0_safe_receiver = this.yn_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.yk(this.rn_1.ap(this.co_1));
    }
    if (this.co_1 === this.rn_1.uo_1) {
      var tmp1_safe_receiver = this.yn_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        tmp1_safe_receiver.uj(this.sn_1);
      }
    }
  }
  if (this.co_1 < this.rn_1.uo_1) {
    this.rn_1.xo(this.wn_1, this.co_1);
  } else {
    this.wn_1.globalAlpha = 0.2;
    this.wn_1.drawImage(this.xn_1, 0.0, 0.0);
    this.wn_1.globalAlpha = 1.0;
  }
  this.eo_1 = now / (this.rn_1.uo_1 + 180 | 0);
  if (this.eo_1 >= 1) {
    this.bp();
  }
  return true;
};
protoOf(Clip).bp = function () {
  if (this.do_1)
    return Unit_instance;
  this.do_1 = true;
  if (this.zn_1.state != 'inactive') {
    this.zn_1.stop();
  }
};
function get_SKINS() {
  _init_properties_Figures_kt__p88n6l();
  return SKINS;
}
var SKINS;
function get_HAIR() {
  _init_properties_Figures_kt__p88n6l();
  return HAIR;
}
var HAIR;
function shade(color, by) {
  _init_properties_Figures_kt__p88n6l();
  var n = toInt(drop_0(color, 1), 16);
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0([n >> 16, n >> 8 & 255, n & 255]);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = numberToInt(by < 0 ? item * (1 + by) : item + (255 - item | 0) * by);
    destination.f(tmp$ret$2);
  }
  var parts = destination;
  return 'rgb(' + joinToString_0(parts, ',') + ')';
}
function runner(_this__u8e3s4, who, facing, stride, moving, air) {
  air = air === VOID ? 0.0 : air;
  _init_properties_Figures_kt__p88n6l();
  var tint = get_TINTS().j(who);
  var a = imul_0(facing, 2) * 3.141592653589793 / 1024;
  // Inline function 'kotlin.math.cos' call
  var side = Math.cos(a);
  // Inline function 'kotlin.math.sin' call
  var away = Math.sin(a) < -0.5;
  var tmp;
  if (moving) {
    // Inline function 'kotlin.math.sin' call
    tmp = Math.sin(stride);
  } else {
    tmp = 0.0;
  }
  var swing = tmp;
  var tmp_0;
  if (moving) {
    // Inline function 'kotlin.math.cos' call
    // Inline function 'kotlin.math.abs' call
    var x = Math.cos(stride);
    tmp_0 = Math.abs(x) * 0.05;
  } else {
    tmp_0 = 0.0;
  }
  var bounce = tmp_0;
  // Inline function 'nine.web.fill' call
  _this__u8e3s4.fillStyle = 'rgba(27,33,64,.25)';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 0.0, 0.3 - air * 0.08, 0.12 - air * 0.03);
  _this__u8e3s4.fill();
  // Inline function 'nine.web.at' call
  var y = -air - bounce;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(0.0, y);
  if (!(1.0 === 1.0)) {
    _this__u8e3s4.scale(1.0, 1.0);
  }
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  _this__u8e3s4.lineCap = 'round';
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  _this__u8e3s4.lineJoin = 'round';
  // Inline function 'kotlin.doubleArrayOf' call
  var indexedObject = new Float64Array([-1.0, 1.0]);
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var s = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    // Inline function 'nine.web.inked' call
    var color = shade(tint, -0.45);
    _this__u8e3s4.beginPath();
    var tmp_1 = s * 0.11 + side * swing * s * 0.13;
    var tmp_2 = -0.05;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = swing * s;
    var tmp$ret$18 = Math.max(0.0, b);
    oval(_this__u8e3s4, tmp_1, tmp_2 - tmp$ret$18 * 0.09, 0.095, 0.075);
    _this__u8e3s4.fillStyle = color;
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#1b2140';
    _this__u8e3s4.lineWidth = 0.045;
    _this__u8e3s4.stroke();
  }
  if (who === 1 && !away) {
    plank(_this__u8e3s4, side);
  }
  if (who === 3) {
    cape(_this__u8e3s4, swing, side);
  }
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.2, -0.42, 0.4, 0.36, 0.14);
  _this__u8e3s4.fillStyle = tint;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.fill' call
  _this__u8e3s4.fillStyle = shade(tint, 0.35);
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.13, -0.34, 0.26, 0.09, 0.04);
  _this__u8e3s4.fill();
  if (who === 1 && away) {
    plank(_this__u8e3s4, side);
  }
  // Inline function 'kotlin.doubleArrayOf' call
  var indexedObject_0 = new Float64Array([-1.0, 1.0]);
  var inductionVariable_0 = 0;
  var last_0 = indexedObject_0.length;
  while (inductionVariable_0 < last_0) {
    var s_0 = indexedObject_0[inductionVariable_0];
    inductionVariable_0 = inductionVariable_0 + 1 | 0;
    // Inline function 'nine.web.inked' call
    var color_0 = get_SKINS().j(who);
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, s_0 * 0.23 - side * swing * s_0 * 0.1, -0.25, 0.065);
    _this__u8e3s4.fillStyle = color_0;
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#1b2140';
    _this__u8e3s4.lineWidth = 0.045;
    _this__u8e3s4.stroke();
  }
  var tmp2 = side * 0.03;
  // Inline function 'nine.web.at' call
  var y_0 = -0.62;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(tmp2, y_0);
  if (!(1.0 === 1.0)) {
    _this__u8e3s4.scale(1.0, 1.0);
  }
  if (who === 2) {
    spikes(_this__u8e3s4, side);
  }
  // Inline function 'nine.web.inked' call
  var color_1 = away ? get_HAIR().j(who) : get_SKINS().j(who);
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 0.0, 0.27, 0.25);
  _this__u8e3s4.fillStyle = color_1;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  if (!away) {
    face(_this__u8e3s4, side);
  }
  switch (who) {
    case 0:
      helmet(_this__u8e3s4, tint, side);
      break;
    case 1:
      beanie(_this__u8e3s4, tint);
      break;
    case 2:
      headband(_this__u8e3s4, tint, side, swing);
      break;
    case 3:
      hood(_this__u8e3s4, tint, away);
      break;
    case 4:
      bells(_this__u8e3s4, tint, stride, moving);
      break;
  }
  _this__u8e3s4.restore();
  _this__u8e3s4.restore();
}
function face(_this__u8e3s4, side) {
  _init_properties_Figures_kt__p88n6l();
  // Inline function 'kotlin.doubleArrayOf' call
  var indexedObject = new Float64Array([-1.0, 1.0]);
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var s = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    // Inline function 'nine.web.fill' call
    _this__u8e3s4.fillStyle = '#1b2140';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, side * 0.1 + s * 0.085, 0.045, 0.034, 0.05);
    _this__u8e3s4.fill();
    // Inline function 'nine.web.fill' call
    _this__u8e3s4.fillStyle = '#fff';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, side * 0.1 + s * 0.085 + 0.01, 0.028, 0.012);
    _this__u8e3s4.fill();
  }
  // Inline function 'nine.web.line' call
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.028;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.arc(side * 0.12, 0.11, 0.045, 0.2, 3.141592653589793 - 0.2);
  _this__u8e3s4.stroke();
}
function plank(_this__u8e3s4, side) {
  _init_properties_Figures_kt__p88n6l();
  var tmp2 = -side * 0.05;
  // Inline function 'nine.web.at' call
  var y = -0.3;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(tmp2, y);
  if (!(1.0 === 1.0)) {
    _this__u8e3s4.scale(1.0, 1.0);
  }
  _this__u8e3s4.rotate(-0.5);
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.4, -0.06, 0.8, 0.12, 0.03);
  _this__u8e3s4.fillStyle = '#c98a4b';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  _this__u8e3s4.restore();
  return Unit_instance;
}
function cape(_this__u8e3s4, swing, side) {
  _init_properties_Figures_kt__p88n6l();
  // Inline function 'nine.web.inked' call
  var color = shade(get_TINTS().j(3), -0.3);
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-0.17, -0.42);
  _this__u8e3s4.quadraticCurveTo(-0.36 - side * 0.08, -0.2, -0.3 - side * 0.12, -0.04 + swing * 0.03);
  _this__u8e3s4.lineTo(0.3 - side * 0.12, -0.04 - swing * 0.03);
  _this__u8e3s4.quadraticCurveTo(0.36 - side * 0.08, -0.2, 0.17, -0.42);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  return Unit_instance;
}
function helmet(_this__u8e3s4, tint, side) {
  _init_properties_Figures_kt__p88n6l();
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.arc(0.0, -0.05, 0.285, 3.141592653589793, 2 * 3.141592653589793);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = tint;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.inked' call
  var color = shade(tint, 0.25);
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.34 + side * 0.05, -0.09, 0.68, 0.085, 0.04);
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.inked' call
  var color_0 = shade(tint, 0.5);
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.06, -0.36, 0.12, 0.27, 0.05);
  _this__u8e3s4.fillStyle = color_0;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
}
function beanie(_this__u8e3s4, tint) {
  _init_properties_Figures_kt__p88n6l();
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, -0.36, 0.09);
  _this__u8e3s4.fillStyle = '#fff8ea';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-0.27, -0.06);
  _this__u8e3s4.bezierCurveTo(-0.28, -0.42, 0.28, -0.42, 0.27, -0.06);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = tint;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.inked' call
  var color = shade(tint, 0.4);
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.3, -0.13, 0.6, 0.11, 0.05);
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
}
function spikes(_this__u8e3s4, side) {
  _init_properties_Figures_kt__p88n6l();
  // Inline function 'nine.web.inked' call
  var color = get_HAIR().j(2);
  _this__u8e3s4.beginPath();
  corners(_this__u8e3s4, new Float64Array([-0.27, 0.05, -0.4 - side * 0.05, -0.12, -0.26, -0.13, -0.3 - side * 0.08, -0.36, -0.11, -0.25, -0.02 - side * 0.1, -0.46, 0.1, -0.25, 0.28 - side * 0.08, -0.37, 0.25, -0.13, 0.4 - side * 0.05, -0.12, 0.27, 0.05]));
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  return Unit_instance;
}
function headband(_this__u8e3s4, tint, side, swing) {
  _init_properties_Figures_kt__p88n6l();
  var inductionVariable = 0;
  if (inductionVariable <= 1)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'nine.web.line' call
      _this__u8e3s4.strokeStyle = '#1b2140';
      _this__u8e3s4.lineWidth = 0.1;
      _this__u8e3s4.beginPath();
      tail(_this__u8e3s4, side, swing, k);
      _this__u8e3s4.stroke();
    }
     while (inductionVariable <= 1);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 1)
    do {
      var k_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      // Inline function 'nine.web.line' call
      _this__u8e3s4.strokeStyle = tint;
      _this__u8e3s4.lineWidth = 0.055;
      _this__u8e3s4.beginPath();
      tail(_this__u8e3s4, side, swing, k_0);
      _this__u8e3s4.stroke();
    }
     while (inductionVariable_0 <= 1);
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-0.265, -0.06);
  _this__u8e3s4.quadraticCurveTo(0.0, -0.14, 0.265, -0.06);
  _this__u8e3s4.lineTo(0.245, -0.15);
  _this__u8e3s4.quadraticCurveTo(0.0, -0.235, -0.245, -0.15);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = tint;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
}
function tail(_this__u8e3s4, side, swing, k) {
  _init_properties_Figures_kt__p88n6l();
  var s = side >= 0 ? -1 : 1;
  _this__u8e3s4.moveTo(s * 0.26, -0.1);
  _this__u8e3s4.quadraticCurveTo(s * 0.38, -0.16 + k * 0.1, s * (0.5 - k * 0.06), -0.08 + k * 0.1 + swing * 0.05);
}
function hood(_this__u8e3s4, tint, away) {
  _init_properties_Figures_kt__p88n6l();
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-0.27, 0.16);
  _this__u8e3s4.bezierCurveTo(-0.42, -0.2, -0.16, -0.34, 0.06, -0.47);
  _this__u8e3s4.bezierCurveTo(0.1, -0.33, 0.42, -0.2, 0.27, 0.16);
  if (away) {
    _this__u8e3s4.closePath();
  } else {
    _this__u8e3s4.bezierCurveTo(0.24, -0.16, -0.24, -0.16, -0.27, 0.16);
    _this__u8e3s4.closePath();
  }
  _this__u8e3s4.fillStyle = tint;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
}
function bells(_this__u8e3s4, tint, stride, moving) {
  _init_properties_Figures_kt__p88n6l();
  var tmp;
  if (moving) {
    // Inline function 'kotlin.math.sin' call
    tmp = Math.sin(stride) * 0.05;
  } else {
    tmp = 0.0;
  }
  var wag = tmp;
  // Inline function 'kotlin.doubleArrayOf' call
  var indexedObject = new Float64Array([-1.0, 1.0]);
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var s = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    // Inline function 'nine.web.inked' call
    var color = s < 0 ? tint : shade(tint, 0.55);
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(0.0, -0.12);
    _this__u8e3s4.quadraticCurveTo(s * 0.1, -0.44, s * 0.36, -0.36 + wag * s);
    _this__u8e3s4.quadraticCurveTo(s * 0.22, -0.2, s * 0.28, -0.04);
    _this__u8e3s4.closePath();
    _this__u8e3s4.fillStyle = color;
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#1b2140';
    _this__u8e3s4.lineWidth = 0.045;
    _this__u8e3s4.stroke();
    // Inline function 'nine.web.inked' call
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, s * 0.38, -0.33 + wag * s, 0.065);
    _this__u8e3s4.fillStyle = '#ffd23f';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#1b2140';
    _this__u8e3s4.lineWidth = 0.045;
    _this__u8e3s4.stroke();
  }
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.28, -0.13, 0.56, 0.09, 0.04);
  _this__u8e3s4.fillStyle = tint;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
}
function owl(_this__u8e3s4, facing, alarm, asleep, time) {
  _init_properties_Figures_kt__p88n6l();
  var a = imul_0(facing, 2) * 3.141592653589793 / 1024;
  // Inline function 'kotlin.math.cos' call
  var side = Math.cos(a);
  // Inline function 'kotlin.math.sin' call
  var deep = Math.sin(a);
  var body = '#5b4a7d';
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  _this__u8e3s4.lineJoin = 'round';
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.38, -0.3, 0.76, 0.62, 0.1);
  _this__u8e3s4.fillStyle = '#8a93b8';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.fill' call
  _this__u8e3s4.fillStyle = '#aab2d2';
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.35, -0.27, 0.7, 0.2, 0.08);
  _this__u8e3s4.fill();
  // Inline function 'nine.web.at' call
  var y = -0.22;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(0.0, y);
  if (!(1.0 === 1.0)) {
    _this__u8e3s4.scale(1.0, 1.0);
  }
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-0.3, 0.02);
  _this__u8e3s4.bezierCurveTo(-0.38, -0.5, 0.38, -0.5, 0.3, 0.02);
  _this__u8e3s4.closePath();
  _this__u8e3s4.fillStyle = body;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.fill' call
  _this__u8e3s4.fillStyle = '#cdbcec';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, -0.08, 0.17, 0.2);
  _this__u8e3s4.fill();
  var inductionVariable = -1;
  if (inductionVariable <= 1)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'nine.web.line' call
      _this__u8e3s4.strokeStyle = body;
      _this__u8e3s4.lineWidth = 0.03;
      _this__u8e3s4.beginPath();
      _this__u8e3s4.arc(i * 0.09, -0.12 + abs_0(i) * 0.02, 0.04, 0.2, 3.141592653589793 - 0.2);
      _this__u8e3s4.stroke();
    }
     while (inductionVariable <= 1);
  // Inline function 'nine.web.line' call
  _this__u8e3s4.strokeStyle = body;
  _this__u8e3s4.lineWidth = 0.03;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.arc(0.0, -0.02, 0.04, 0.2, 3.141592653589793 - 0.2);
  _this__u8e3s4.stroke();
  // Inline function 'kotlin.doubleArrayOf' call
  var indexedObject = new Float64Array([-1.0, 1.0]);
  var inductionVariable_0 = 0;
  var last = indexedObject.length;
  while (inductionVariable_0 < last) {
    var s = indexedObject[inductionVariable_0];
    inductionVariable_0 = inductionVariable_0 + 1 | 0;
    // Inline function 'nine.web.inked' call
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(s * 0.2, -0.3);
    _this__u8e3s4.quadraticCurveTo(s * 0.46, -0.22, s * 0.31, 0.06);
    _this__u8e3s4.quadraticCurveTo(s * 0.17, -0.06, s * 0.2, -0.3);
    _this__u8e3s4.fillStyle = '#46386a';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#1b2140';
    _this__u8e3s4.lineWidth = 0.045;
    _this__u8e3s4.stroke();
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 2)
      do {
        var k = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        // Inline function 'nine.web.fill' call
        _this__u8e3s4.fillStyle = '#ffb02e';
        _this__u8e3s4.beginPath();
        oval(_this__u8e3s4, s * 0.12 + (k - 1 | 0) * 0.045, 0.03, 0.026, 0.04);
        _this__u8e3s4.fill();
      }
       while (inductionVariable_1 <= 2);
  }
  var tmp2 = side * 0.05;
  var tmp = -0.46 + deep * 0.03;
  var tmp_0 = alarm * 0.05;
  // Inline function 'kotlin.math.sin' call
  var x = time * 30;
  // Inline function 'kotlin.math.abs' call
  var x_0 = Math.sin(x);
  // Inline function 'nine.web.at' call
  var y_0 = tmp - tmp_0 * Math.abs(x_0);
  _this__u8e3s4.save();
  _this__u8e3s4.translate(tmp2, y_0);
  if (!(1.0 === 1.0)) {
    _this__u8e3s4.scale(1.0, 1.0);
  }
  // Inline function 'kotlin.doubleArrayOf' call
  var indexedObject_0 = new Float64Array([-1.0, 1.0]);
  var inductionVariable_2 = 0;
  var last_0 = indexedObject_0.length;
  while (inductionVariable_2 < last_0) {
    var s_0 = indexedObject_0[inductionVariable_2];
    inductionVariable_2 = inductionVariable_2 + 1 | 0;
    // Inline function 'nine.web.inked' call
    _this__u8e3s4.beginPath();
    corners(_this__u8e3s4, new Float64Array([s_0 * 0.1, -0.25, s_0 * 0.45, -0.34, s_0 * 0.34, -0.12]));
    _this__u8e3s4.fillStyle = body;
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#1b2140';
    _this__u8e3s4.lineWidth = 0.045;
    _this__u8e3s4.stroke();
  }
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 0.0, 0.36, 0.3);
  _this__u8e3s4.fillStyle = body;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  if (deep > -0.75 || asleep) {
    var look = side * 0.09;
    // Inline function 'kotlin.doubleArrayOf' call
    var indexedObject_1 = new Float64Array([-1.0, 1.0]);
    var inductionVariable_3 = 0;
    var last_1 = indexedObject_1.length;
    while (inductionVariable_3 < last_1) {
      var s_1 = indexedObject_1[inductionVariable_3];
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      // Inline function 'nine.web.fill' call
      _this__u8e3s4.fillStyle = '#cdbcec';
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, look + s_1 * 0.135, 0.02, 0.185, 0.2);
      _this__u8e3s4.fill();
    }
    // Inline function 'kotlin.doubleArrayOf' call
    var indexedObject_2 = new Float64Array([-1.0, 1.0]);
    var inductionVariable_4 = 0;
    var last_2 = indexedObject_2.length;
    $l$loop: while (inductionVariable_4 < last_2) {
      var s_2 = indexedObject_2[inductionVariable_4];
      inductionVariable_4 = inductionVariable_4 + 1 | 0;
      var x_1 = look + s_2 * 0.14;
      // Inline function 'nine.web.inked' call
      var color = asleep ? '#8d7bb5' : alarm > 0 ? '#ffd9d2' : '#fff8ea';
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, x_1, -0.01, 0.135);
      _this__u8e3s4.fillStyle = color;
      _this__u8e3s4.fill();
      _this__u8e3s4.strokeStyle = '#1b2140';
      _this__u8e3s4.lineWidth = 0.045;
      _this__u8e3s4.stroke();
      if (asleep) {
        // Inline function 'nine.web.line' call
        _this__u8e3s4.strokeStyle = '#1b2140';
        _this__u8e3s4.lineWidth = 0.035;
        _this__u8e3s4.beginPath();
        _this__u8e3s4.arc(x_1, -0.03, 0.08, 0.3, 3.141592653589793 - 0.3);
        _this__u8e3s4.stroke();
        continue $l$loop;
      }
      // Inline function 'nine.web.fill' call
      _this__u8e3s4.fillStyle = '#ff5247';
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, x_1 + side * 0.05, -0.01 + deep * 0.05, 0.085);
      _this__u8e3s4.fill();
      // Inline function 'nine.web.fill' call
      _this__u8e3s4.fillStyle = '#1b2140';
      _this__u8e3s4.beginPath();
      oval(_this__u8e3s4, x_1 + side * 0.07, -0.01 + deep * 0.07, 0.042);
      _this__u8e3s4.fill();
    }
    // Inline function 'nine.web.inked' call
    var width = 0.045 * 0.8;
    _this__u8e3s4.beginPath();
    corners(_this__u8e3s4, new Float64Array([look - 0.065, 0.06, look + 0.065, 0.06, look, 0.23]));
    _this__u8e3s4.fillStyle = '#ffb02e';
    _this__u8e3s4.fill();
    _this__u8e3s4.strokeStyle = '#1b2140';
    _this__u8e3s4.lineWidth = width;
    _this__u8e3s4.stroke();
  }
  _this__u8e3s4.restore();
  _this__u8e3s4.restore();
}
function lantern(_this__u8e3s4, by, missed, time, fresh, loose) {
  loose = loose === VOID ? false : loose;
  _init_properties_Figures_kt__p88n6l();
  var lit = by >= 0;
  if (!loose) {
    // Inline function 'nine.web.fill' call
    _this__u8e3s4.fillStyle = 'rgba(27,33,64,.18)';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, 0.0, 0.0, 0.18, 0.07);
    _this__u8e3s4.fill();
    // Inline function 'nine.web.line' call
    _this__u8e3s4.strokeStyle = '#1b2140';
    _this__u8e3s4.lineWidth = 0.06;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.moveTo(0.0, 0.0);
    _this__u8e3s4.lineTo(0.0, -0.3);
    _this__u8e3s4.stroke();
  }
  var tmp = -0.46;
  // Inline function 'kotlin.math.sin' call
  var x = time * 2.4;
  var tmp4 = tmp + Math.sin(x) * 0.015;
  // Inline function 'nine.web.at' call
  var scale = 1 + fresh * 0.5;
  _this__u8e3s4.save();
  _this__u8e3s4.translate(0.0, tmp4);
  if (!(scale === 1.0)) {
    _this__u8e3s4.scale(scale, scale);
  }
  // Inline function 'nine.web.inked' call
  var color = lit ? get_TINTS().j(by) : '#9aa3bf';
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.1, 0.17, 0.2, 0.07, 0.02);
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.inked' call
  var color_0 = lit ? get_TINTS().j(by) : '#9aa3bf';
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.1, -0.24, 0.2, 0.07, 0.02);
  _this__u8e3s4.fillStyle = color_0;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.inked' call
  var color_1 = lit ? '#ffd23f' : '#f3f0ea';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 0.0, 0.24, 0.19);
  _this__u8e3s4.fillStyle = color_1;
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.line' call
  _this__u8e3s4.strokeStyle = lit ? '#f0a818' : '#c9cbd6';
  _this__u8e3s4.lineWidth = 0.03;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.ellipse(0.0, 0.0, 0.1, 0.17, 0.0, 0.0, 2 * 3.141592653589793);
  _this__u8e3s4.stroke();
  if (lit) {
    // Inline function 'nine.web.fill' call
    _this__u8e3s4.fillStyle = 'rgba(255,255,255,.75)';
    _this__u8e3s4.beginPath();
    oval(_this__u8e3s4, -0.1, -0.07, 0.05, 0.035);
    _this__u8e3s4.fill();
  }
  if (!lit && missed) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$17 = [0.07, 0.06];
    _this__u8e3s4.setLineDash(tmp$ret$17);
    // Inline function 'nine.web.line' call
    _this__u8e3s4.strokeStyle = '#ff5247';
    _this__u8e3s4.lineWidth = 0.05;
    _this__u8e3s4.beginPath();
    _this__u8e3s4.ellipse(0.0, 0.0, 0.33, 0.3, 0.0, 0.0, 2 * 3.141592653589793);
    _this__u8e3s4.stroke();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$22 = [];
    _this__u8e3s4.setLineDash(tmp$ret$22);
  }
  _this__u8e3s4.restore();
}
function decoy(_this__u8e3s4, time, left) {
  _init_properties_Figures_kt__p88n6l();
  // Inline function 'kotlin.math.sin' call
  var x = time * 14;
  var wag = Math.sin(x) * 0.16;
  // Inline function 'nine.web.fill' call
  _this__u8e3s4.fillStyle = 'rgba(27,33,64,.2)';
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 0.0, 0.22, 0.09);
  _this__u8e3s4.fill();
  // Inline function 'nine.web.line' call
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.05;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-0.08, 0.0);
  var inductionVariable = 1;
  if (inductionVariable <= 5)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      _this__u8e3s4.lineTo(((i % 2 | 0) === 0 ? -0.08 : 0.08) + wag * i / 8, -0.055 * i);
    }
     while (inductionVariable <= 5);
  _this__u8e3s4.stroke();
  var tmp4 = -0.42;
  // Inline function 'nine.web.at' call
  var scale = 0.5 + 0.35 * coerceIn(left, 0.0, 1.0);
  _this__u8e3s4.save();
  _this__u8e3s4.translate(wag, tmp4);
  if (!(scale === 1.0)) {
    _this__u8e3s4.scale(scale, scale);
  }
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  oval(_this__u8e3s4, 0.0, 0.0, 0.24);
  _this__u8e3s4.fillStyle = '#fff';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.06;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.line' call
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-0.12, -0.05);
  _this__u8e3s4.lineTo(-0.05, 0.02);
  _this__u8e3s4.moveTo(-0.05, -0.05);
  _this__u8e3s4.lineTo(-0.12, 0.02);
  _this__u8e3s4.moveTo(0.12, -0.05);
  _this__u8e3s4.lineTo(0.05, 0.02);
  _this__u8e3s4.moveTo(0.05, -0.05);
  _this__u8e3s4.lineTo(0.12, 0.02);
  _this__u8e3s4.stroke();
  bells(_this__u8e3s4, get_TINTS().j(4), time * 14, true);
  _this__u8e3s4.restore();
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 1)
    do {
      var k = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var r = (time * 1.6 + k * 0.5) % 1;
      _this__u8e3s4.globalAlpha = (1 - r) * 0.7;
      // Inline function 'nine.web.line' call
      _this__u8e3s4.strokeStyle = get_TINTS().j(4);
      _this__u8e3s4.lineWidth = 0.04;
      _this__u8e3s4.beginPath();
      _this__u8e3s4.ellipse(0.0, 0.0, 0.3 + r, 0.12 + r * 0.45, 0.0, 0.0, 2 * 3.141592653589793);
      _this__u8e3s4.stroke();
      _this__u8e3s4.globalAlpha = 1.0;
    }
     while (inductionVariable_0 <= 1);
}
function weight(_this__u8e3s4) {
  _init_properties_Figures_kt__p88n6l();
  // Inline function 'nine.web.inked' call
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.27, -0.34, 0.54, 0.34, 0.04);
  _this__u8e3s4.fillStyle = '#c8552c';
  _this__u8e3s4.fill();
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.045;
  _this__u8e3s4.stroke();
  // Inline function 'nine.web.fill' call
  _this__u8e3s4.fillStyle = '#e8774a';
  _this__u8e3s4.beginPath();
  box(_this__u8e3s4, -0.24, -0.31, 0.48, 0.11, 0.03);
  _this__u8e3s4.fill();
  // Inline function 'nine.web.line' call
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = 0.03;
  _this__u8e3s4.beginPath();
  _this__u8e3s4.moveTo(-0.26, -0.18);
  _this__u8e3s4.lineTo(0.26, -0.18);
  _this__u8e3s4.moveTo(0.0, -0.18);
  _this__u8e3s4.lineTo(0.0, -0.01);
  _this__u8e3s4.stroke();
}
var properties_initialized_Figures_kt_my171b;
function _init_properties_Figures_kt__p88n6l() {
  if (!properties_initialized_Figures_kt_my171b) {
    properties_initialized_Figures_kt_my171b = true;
    SKINS = listOf_0(['#f2c49b', '#8a5a3c', '#fbdcc0', '#c98d62', '#6b4430']);
    HAIR = listOf_0(['#5a3a28', '#20222f', '#ffdf6b', '#3b2a4a', '#241a22']);
  }
}
function Runner_0(b) {
  this.cp_1 = b.yc_1;
  this.dp_1 = b.zc_1;
  this.ep_1 = b.ad_1;
  this.fp_1 = b.bd_1;
  this.gp_1 = b.cd_1;
  this.hp_1 = b.ld_1;
  this.ip_1 = b.id_1;
  this.jp_1 = b.jd_1;
  this.kp_1 = b.kd_1;
  this.lp_1 = b.dd_1;
  this.mp_1 = b.ed_1;
  this.np_1 = b.fd_1;
  this.op_1 = b.gd_1;
  this.pp_1 = b.hd_1;
}
function Puff(x, y, age, left) {
  this.qp_1 = x;
  this.rp_1 = y;
  this.sp_1 = age;
  this.tp_1 = left;
}
function Frame(world) {
  this.up_1 = world.zb_1;
  this.vp_1 = world.cc_1;
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = world.dc_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = new Runner_0(item);
    destination.f(tmp$ret$2);
  }
  tmp.wp_1 = destination;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.copyOf' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_0.xp_1 = world.ec_1.slice();
  var tmp_1 = this;
  // Inline function 'kotlin.collections.copyOf' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_1.yp_1 = world.fc_1.slice();
  this.zp_1 = world.wf();
  this.aq_1 = copyOf_1(world.gc_1);
  this.bq_1 = copyOf_1(world.hc_1);
  var tmp_2 = this;
  // Inline function 'kotlin.collections.copyOf' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_2.cq_1 = world.ic_1.slice();
  var tmp_3 = this;
  // Inline function 'kotlin.collections.map' call
  var this_1 = world.jc_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_0 = this_1.g();
  while (_iterator__ex2g4s_0.h()) {
    var item_0 = _iterator__ex2g4s_0.i();
    var tmp$ret$11 = new Puff(item_0.yf_1, item_0.zf_1, world.cc_1 - item_0.ag_1 | 0, item_0.bg_1 - world.cc_1 | 0);
    destination_0.f(tmp$ret$11);
  }
  tmp_3.dq_1 = destination_0;
  var tmp_4 = this;
  // Inline function 'kotlin.collections.map' call
  var this_2 = world.kc_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var _iterator__ex2g4s_1 = this_2.g();
  while (_iterator__ex2g4s_1.h()) {
    var item_1 = _iterator__ex2g4s_1.i();
    var tmp$ret$14 = new Puff(item_1.yf_1, item_1.zf_1, world.cc_1 - item_1.ag_1 | 0, item_1.bg_1 - world.cc_1 | 0);
    destination_1.f(tmp$ret$14);
  }
  tmp_4.eq_1 = destination_1;
  this.fq_1 = toList(world.lc_1);
  this.gq_1 = toList(world.mc_1);
  var tmp_5 = this;
  // Inline function 'kotlin.collections.map' call
  var this_3 = get_indices_3(world.zb_1.ib_1);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
  var inductionVariable = this_3.v_1;
  var last = this_3.w_1;
  if (inductionVariable <= last)
    do {
      var item_2 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = item_2;
      var tmp$ret$17 = world.cg(it);
      destination_2.f(tmp$ret$17);
    }
     while (!(item_2 === last));
  tmp_5.hq_1 = destination_2;
  this.iq_1 = toList(world.nc_1);
  this.jq_1 = world.vf(last_0(world.dc_1));
}
protoOf(Frame).kq = function (b, before) {
  var tmp0_safe_receiver = getOrNull_0(before.wp_1, b.cp_1);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.jp_1;
  var then = tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
  return then < 0 || b.jp_1 >= 0 || this.vp_1 <= then ? -1 : this.vp_1 - then | 0;
};
var static_init_called_4;
function static_init_4() {
  if (static_init_called_4)
    return Unit_instance;
  static_init_called_4 = true;
  Phase_READY_instance = new Phase('READY', 0);
  Phase_PLAY_instance = new Phase('PLAY', 1);
  Phase_REWIND_instance = new Phase('REWIND', 2);
  Phase_SHOW_instance = new Phase('SHOW', 3);
  Phase_END_instance = new Phase('END', 4);
}
var Phase_READY_instance;
var Phase_PLAY_instance;
var Phase_REWIND_instance;
var Phase_SHOW_instance;
var Phase_END_instance;
function Phase(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function _get_tense__azyd1a($this) {
  var tmp;
  if (!$this.xk().zp_1) {
    var tmp0 = $this.xk().wp_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.l();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.jp_1 < 0 ? element.ip_1 > 0 : ($this.xk().vp_1 - element.jp_1 | 0) < 45) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    tmp = tmp$ret$0;
  } else {
    tmp = false;
  }
  return tmp;
}
function play($this) {
  $this.ri_1 = $this.xh_1.ck_1 === 0 && !$this.xh_1.dk_1 ? $this.ri_1 + 1 | 0 : 0;
  if ($this.ri_1 === 0)
    $this.xi_1 = false;
  last_0($this.di_1.rk_1).bf($this.xh_1.ck_1, $this.xh_1.dk_1 && !($this.ej() && $this.ci_1 === 0));
  advance($this);
  var tmp;
  if ($this.ej()) {
    var tmp_0;
    var tmp0 = $this.xk().xp_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.none' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (element < 0) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0) {
      tmp_0 = true;
    } else {
      var tmp_1;
      if (last_0($this.xk().wp_1).mp_1 === 0) {
        var tmp_2 = $this.xk().vp_1;
        var tmp0_safe_receiver = $this.ji_1;
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.xp_1;
        var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : max(tmp1_safe_receiver);
        tmp_1 = tmp_2 > ((tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs) + 1 | 0);
      } else {
        tmp_1 = false;
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  var finished = tmp;
  if (finished) {
    $this.fi_1 = $this.fi_1 + 1 | 0;
  }
  if (!$this.di_1.xd() && $this.fi_1 < 30)
    return Unit_instance;
  $this.fi_1 = 0;
  $this.ei_1 = $this.xk().vp_1;
  $this.hi_1 = $this.di_1.lq();
  $this.ii_1 = $this.di_1.mq();
  $this.ki_1 = new News($this.ji_1, $this.xk(), $this.di_1.nq($this.ci_1));
  var tmp_3 = $this;
  var tmp_4;
  var tmp_5;
  if ($this.ej()) {
    $this.qi_1 = $this.qi_1 + 1 | 0;
    tmp_5 = $this.qi_1 < 3;
  } else {
    tmp_5 = false;
  }
  if (tmp_5) {
    // Inline function 'kotlin.collections.count' call
    var count = 0;
    var indexedObject = $this.xk().xp_1;
    var inductionVariable_0 = 0;
    var last_1 = indexedObject.length;
    while (inductionVariable_0 < last_1) {
      var element_0 = indexedObject[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (element_0 >= 0) {
        count = count + 1 | 0;
      }
    }
    tmp_4 = count < imul_0(2, $this.ci_1 + 1 | 0);
  } else {
    tmp_4 = false;
  }
  tmp_3.pi_1 = tmp_4;
  enter($this, Phase_REWIND_getInstance());
  if (!$this.wk()) {
    $this.yh_1.oq();
  }
}
function advance($this) {
  $this.di_1.vk();
  $this.yh_1.yk($this.di_1.xk());
  var tmp;
  if ($this.bi_1.equals(Phase_PLAY_getInstance()) && !($this.ji_1 == null)) {
    var tmp0 = $this.xk().wp_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.l();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if ($this.xk().kq(element, ensureNotNull($this.ji_1)) === 12) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    tmp = tmp$ret$0;
  } else {
    tmp = false;
  }
  if (tmp) {
    $this.yh_1.pq();
  }
}
function next($this) {
  if ($this.pi_1) {
    $this.pi_1 = false;
    $this.di_1 = new Reel($this.di_1.qk_1, plus(take($this.di_1.rk_1, $this.ci_1), new Track()));
    $this.hi_1 = take($this.hi_1, $this.ci_1);
    $this.yh_1.zj();
    return enter($this, Phase_READY_getInstance());
  }
  $this.qi_1 = 0;
  $this.mi_1 = false;
  $this.ji_1 = $this.di_1.qq();
  if ($this.ci_1 < get_lastIndex_4($this.di_1.qk_1.hb_1)) {
    $this.ci_1 = $this.ci_1 + 1 | 0;
    $this.di_1 = new Reel($this.di_1.qk_1, plus($this.di_1.rk_1, new Track()));
    $this.yh_1.zj();
    enter($this, Phase_READY_getInstance());
  } else if ($this.ej()) {
    enter($this, Phase_END_getInstance());
  } else {
    $this.ci_1 = -1;
    $this.ui_1 = climax(Companion_instance_12.yd($this.di_1.qk_1, $this.di_1.rk_1));
    $this.di_1 = new Reel($this.di_1.qk_1, $this.di_1.rk_1);
    enter($this, Phase_SHOW_getInstance());
  }
}
function enter($this, p) {
  $this.bi_1 = p;
  $this.gi_1 = 0;
  $this.ni_1 = 0;
  $this.ti_1 = false;
  $this.xi_1 = false;
}
function Companion_22() {
  this.rq_1 = 60;
  this.sq_1 = 90;
  this.tq_1 = 150;
  this.uq_1 = 105;
  this.vq_1 = 480;
  this.wq_1 = 30;
  this.xq_1 = 90;
  this.yq_1 = 45;
  this.zq_1 = 30;
  this.ar_1 = 3;
  this.br_1 = 30;
  this.cr_1 = 120;
  this.dr_1 = 45;
  this.er_1 = 4;
  this.fr_1 = 34;
  this.gr_1 = 8;
  this.hr_1 = 8;
  this.ir_1 = 40;
  this.jr_1 = 90;
  this.kr_1 = 24;
}
var Companion_instance_22;
function Companion_getInstance_22() {
  return Companion_instance_22;
}
function Phase_READY_getInstance() {
  static_init_4();
  return Phase_READY_instance;
}
function Phase_PLAY_getInstance() {
  static_init_4();
  return Phase_PLAY_instance;
}
function Phase_REWIND_getInstance() {
  static_init_4();
  return Phase_REWIND_instance;
}
function Phase_SHOW_getInstance() {
  static_init_4();
  return Phase_SHOW_instance;
}
function Phase_END_getInstance() {
  static_init_4();
  return Phase_END_instance;
}
function Game(mapNumber, crew, side, input, sound, fresh, learning) {
  fresh = fresh === VOID ? false : fresh;
  learning = learning === VOID ? false : learning;
  this.uh_1 = mapNumber;
  this.vh_1 = crew;
  this.wh_1 = side;
  this.xh_1 = input;
  this.yh_1 = sound;
  this.zh_1 = fresh;
  this.ai_1 = learning;
  this.bi_1 = Phase_READY_getInstance();
  this.ci_1 = 0;
  this.di_1 = new Reel(this.uh_1 == null ? get_WARM_UP() : get_MAPS().j(this.uh_1), listOf(new Track()));
  this.ei_1 = 540;
  this.fi_1 = 0;
  this.gi_1 = 0;
  this.hi_1 = emptyList();
  this.ii_1 = emptyList();
  this.ji_1 = null;
  this.ki_1 = new News();
  var tmp = this;
  // Inline function 'kotlin.collections.mutableSetOf' call
  tmp.li_1 = LinkedHashSet_init_$Create$();
  this.mi_1 = false;
  this.ni_1 = 0;
  this.oi_1 = 0;
  this.pi_1 = false;
  this.qi_1 = 0;
  this.ri_1 = 0;
  this.si_1 = false;
  this.ti_1 = false;
  this.ui_1 = null;
  this.vi_1 = 0;
  this.wi_1 = 0;
  this.xi_1 = false;
}
protoOf(Game).ej = function () {
  return this.uh_1 == null;
};
protoOf(Game).kj = function () {
  return this.bi_1.equals(Phase_READY_getInstance());
};
protoOf(Game).xk = function () {
  return this.di_1.xk();
};
protoOf(Game).vj = function () {
  return new Replay(ensureNotNull(this.uh_1), this.vh_1, this.di_1.rk_1, this.wh_1);
};
protoOf(Game).lr = function () {
  return this.di_1.qq();
};
protoOf(Game).mr = function () {
  return this.ni_1 / 45;
};
protoOf(Game).nr = function () {
  var tmp;
  if (!this.ej() && (this.bi_1.equals(Phase_PLAY_getInstance()) || !this.ki_1.zr_1) && !(this.mi_1 && this.bi_1.equals(Phase_READY_getInstance()) && this.gi_1 < 120)) {
    // Inline function 'kotlin.let' call
    var it = this.bi_1.equals(Phase_REWIND_getInstance()) || this.bi_1.equals(Phase_PLAY_getInstance()) ? this.ci_1 : this.bi_1.equals(Phase_READY_getInstance()) ? this.ci_1 - 1 | 0 : -1;
    tmp = (it >= 0 && !this.li_1.r(it));
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Game).cj = function () {
  return this.bi_1.equals(Phase_REWIND_getInstance()) && !this.ej() && this.ci_1 === get_lastIndex_4(get_entries()) && this.nr();
};
protoOf(Game).wk = function () {
  return this.ej() && !this.pi_1 && this.ci_1 === get_lastIndex_4(this.di_1.qk_1.hb_1) && (this.bi_1.equals(Phase_REWIND_getInstance()) || this.bi_1.equals(Phase_END_getInstance()));
};
protoOf(Game).as = function () {
  var tmp;
  if (this.bi_1.equals(Phase_SHOW_getInstance())) {
    var tmp0_safe_receiver = this.ui_1;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      var containsLower = tmp0_safe_receiver.ce_1 - 34 | 0;
      var containsUpper = tmp0_safe_receiver.ce_1 + 8 | 0;
      var containsArg = this.xk().vp_1;
      tmp_0 = containsLower <= containsArg ? containsArg <= containsUpper : false;
    }
    tmp = tmp_0 === true;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Game).bs = function () {
  var tmp;
  if (this.bi_1.equals(Phase_SHOW_getInstance())) {
    var tmp0_safe_receiver = this.ui_1;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = this.xk().vp_1 >= tmp0_safe_receiver.ce_1;
    }
    tmp = tmp_0 === true;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Game).gm = function () {
  return !this.cs() ? 1 : this.ai_1 && !this.xi_1 ? 2 : 4;
};
protoOf(Game).ds = function () {
  if (!this.bi_1.equals(Phase_PLAY_getInstance()) || !this.ai_1 || this.cs() || this.fi_1 > 0 || this.xk().zp_1)
    return false;
  var b = last_0(this.xk().wp_1);
  var tmp;
  if (b.hp_1 === 0) {
    var containsUpper = b.mp_1 > 0 ? 2147483647 : 180;
    var containsArg = this.ri_1;
    tmp = 8 <= containsArg ? containsArg <= containsUpper : false;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Game).es = function () {
  return this.as() || this.ds() ? (this.vi_1 + 1.0) / 4 : 1.0;
};
protoOf(Game).fs = function () {
  return this.di_1.fs();
};
protoOf(Game).aj = function () {
  return this.bi_1.equals(Phase_PLAY_getInstance()) && !this.ej() && !this.xi_1 && !this.cs() && !_get_tense__azyd1a(this) && this.ri_1 > 90;
};
protoOf(Game).zi = function () {
  if (this.aj())
    this.xi_1 = true;
};
protoOf(Game).cs = function () {
  if (!this.bi_1.equals(Phase_PLAY_getInstance()) || this.ej() || _get_tense__azyd1a(this))
    return false;
  if (this.xi_1)
    return true;
  var b = last_0(this.xk().wp_1);
  var timing = b.lp_1 > 0 && (this.ci_1 === Runner_MIST_getInstance().w1_1 || this.ci_1 === Runner_JIG_getInstance().w1_1);
  var brick = this.ci_1 === Runner_BRICK_getInstance().w1_1 && b.lp_1 > 0 && this.xk().fq_1.k() < this.di_1.qk_1.jb_1;
  return this.ri_1 > (brick ? 160 : 40) && (this.xk().zp_1 || b.jp_1 >= 0 || (b.mp_1 === 0 && !timing));
};
protoOf(Game).ij = function () {
  this.gi_1 = this.gi_1 + 1 | 0;
  var eager = this.xh_1.ck_1 > 0 && !this.si_1 || (this.xh_1.ek_1 && !this.xh_1.bk_1.equals(Kind_PAD_getInstance()));
  this.si_1 = this.xh_1.ck_1 > 0;
  if (this.oi_1 > 0) {
    this.oi_1 = this.oi_1 - 1 | 0;
  }
  if (this.nr() && !this.bi_1.equals(Phase_PLAY_getInstance()) && this.xh_1.bk_1.equals(Kind_PAD_getInstance())) {
    this.ni_1 = this.xh_1.dk_1 && (this.ni_1 > 0 || this.xh_1.ek_1) ? this.ni_1 + 1 | 0 : 0;
    if (this.ni_1 >= 45)
      return this.gs();
  }
  switch (this.bi_1.w1_1) {
    case 0:
      if (this.xh_1.ck_1 > 0 && this.gi_1 > 24) {
        enter(this, Phase_PLAY_getInstance());
        this.ri_1 = 0;
        play(this);
      } else if (this.xh_1.ek_1)
        this.oi_1 = 30;
      break;
    case 1:
      if (this.ds() && this.xh_1.ck_1 === 0 && !this.xh_1.dk_1) {
        this.vi_1 = (this.vi_1 + 1 | 0) % 4 | 0;
        if (this.vi_1 === 0) {
          play(this);
        } else {
          this.ri_1 = this.ri_1 + 1 | 0;
        }
      } else {
        this.vi_1 = 3;
        play(this);
      }

      break;
    case 2:
      var rewind = this.ai_1 ? 90 : 60;
      // Inline function 'kotlin.comparisons.minOf' call

      var b = this.gi_1 / rewind;
      var t = Math.min(1.0, b);
      if (!this.wk()) {
        this.di_1.hs(numberToInt(this.ei_1 * (1 - t * t * (3 - 2 * t))));
      }

      var read = this.cj() ? 480 : this.ki_1.rr_1 ? 240 : this.ci_1 > 1 && !this.ki_1.yr_1 ? 105 : 150;
      if (eager && this.gi_1 > (this.ai_1 ? rewind + 24 | 0 : rewind / 3 | 0))
        this.ti_1 = true;
      if ((this.gi_1 >= (this.ai_1 && !this.cj() ? imul_0(2, read) : read) || (this.ti_1 && this.gi_1 > rewind)) && this.ni_1 === 0) {
        next(this);
      }

      break;
    case 3:
      if (this.di_1.wk()) {
        this.wi_1 = this.wi_1 + 1 | 0;
        if (this.wi_1 > 30) {
          enter(this, Phase_END_getInstance());
        }
      } else {
        this.vi_1 = (this.vi_1 + 1 | 0) % (this.as() ? 4 : 1) | 0;
        if (this.vi_1 === 0) {
          advance(this);
        }
      }

      break;
    case 4:
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
};
protoOf(Game).bj = function () {
  if (this.cj())
    this.ti_1 = true;
};
protoOf(Game).yi = function () {
  if (!this.bi_1.equals(Phase_SHOW_getInstance()))
    return Unit_instance;
  while (!this.di_1.xd())
    this.di_1.vk();
  enter(this, Phase_END_getInstance());
};
protoOf(Game).gs = function () {
  if (!this.nr())
    return Unit_instance;
  if (this.bi_1.equals(Phase_READY_getInstance())) {
    this.ci_1 = this.ci_1 - 1 | 0;
  }
  var tmp0 = this.li_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = this.ci_1;
  tmp0.f(element);
  this.di_1 = new Reel(this.di_1.qk_1, plus(take(this.di_1.rk_1, this.ci_1), new Track()));
  var tmp;
  if (this.ci_1 === 0) {
    tmp = null;
  } else {
    // Inline function 'kotlin.also' call
    var this_0 = new Reel(this.di_1.qk_1, take(this.di_1.rk_1, this.ci_1));
    while (!this_0.xd())
      this_0.vk();
    tmp = this_0;
  }
  var rest = tmp;
  var tmp_0 = this;
  tmp_0.ji_1 = rest == null ? null : rest.qq();
  var tmp_1 = this;
  // Inline function 'kotlin.collections.orEmpty' call
  var tmp0_elvis_lhs = rest == null ? null : rest.mq();
  tmp_1.ii_1 = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  this.hi_1 = take(this.hi_1, this.ci_1);
  this.yh_1.zj();
  this.mi_1 = true;
  enter(this, Phase_READY_getInstance());
};
function changed($this, caught) {
  var tmp;
  if ($this.or_1 == null || $this.pr_1 == null) {
    tmp = emptyList();
  } else {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = $this.or_1.wp_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!(element.jp_1 >= 0 === caught) && $this.pr_1.wp_1.j(element.cp_1).jp_1 >= 0 === caught) {
        destination.f(element);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
    var _iterator__ex2g4s_0 = destination.g();
    while (_iterator__ex2g4s_0.h()) {
      var item = _iterator__ex2g4s_0.i();
      var tmp$ret$5 = get_entries().j(item.cp_1).pf_1;
      destination_0.f(tmp$ret$5);
    }
    tmp = destination_0;
  }
  return tmp;
}
function sooner($this) {
  var tmp;
  if ($this.or_1 == null || $this.pr_1 == null) {
    tmp = emptyList();
  } else {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = $this.or_1.wp_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var at = $this.pr_1.wp_1.j(element.cp_1).jp_1;
      if (at >= 0 && (at + 12 | 0) < element.jp_1) {
        destination.f(element);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
    var _iterator__ex2g4s_0 = destination.g();
    while (_iterator__ex2g4s_0.h()) {
      var item = _iterator__ex2g4s_0.i();
      var tmp$ret$5 = get_entries().j(item.cp_1).pf_1;
      destination_0.f(tmp$ret$5);
    }
    tmp = destination_0;
  }
  return tmp;
}
function News(before, now, cost) {
  before = before === VOID ? null : before;
  now = now === VOID ? null : now;
  cost = cost === VOID ? false : cost;
  this.or_1 = before;
  this.pr_1 = now;
  this.qr_1 = cost;
  this.rr_1 = (!(this.pr_1 == null) && last_0(this.pr_1.wp_1).jp_1 >= 0);
  var tmp = this;
  var tmp_0;
  if (!(this.pr_1 == null)) {
    // Inline function 'kotlin.let' call
    var it = last_0(this.pr_1.wp_1);
    tmp_0 = (it.mp_1 === 2 && it.lp_1 === get_entries().j(it.cp_1).qf_1);
  } else {
    tmp_0 = false;
  }
  tmp.sr_1 = tmp_0;
  this.tr_1 = changed(this, false);
  var tmp_1 = this;
  var tmp_2;
  var tmp_3;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!this.tr_1.l()) {
    tmp_3 = ensureNotNull(this.pr_1).zp_1;
  } else {
    tmp_3 = false;
  }
  if (tmp_3) {
    var tmp0 = ensureNotNull(this.or_1).wp_1;
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_4;
      if (isInterface(tmp0, Collection)) {
        tmp_4 = tmp0.l();
      } else {
        tmp_4 = false;
      }
      if (tmp_4) {
        tmp$ret$3 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (!(!this.tr_1.r(get_entries().j(element.cp_1).pf_1) || element.jp_1 >= max(this.pr_1.xp_1))) {
          tmp$ret$3 = false;
          break $l$block_0;
        }
      }
      tmp$ret$3 = true;
    }
    tmp_2 = tmp$ret$3;
  } else {
    tmp_2 = false;
  }
  tmp_1.ur_1 = tmp_2;
  this.vr_1 = plus_0(changed(this, true), sooner(this));
  var tmp_5 = this;
  var tmp_6;
  var tmp_7;
  if (!(this.pr_1 == null)) {
    var tmp_8;
    if (this.rr_1) {
      tmp_8 = true;
    } else {
      // Inline function 'kotlin.collections.isNotEmpty' call
      tmp_8 = !this.vr_1.l();
    }
    tmp_7 = tmp_8;
  } else {
    tmp_7 = false;
  }
  if (tmp_7) {
    var tmp0_0 = this.pr_1.wp_1;
    var tmp$ret$6;
    $l$block_2: {
      // Inline function 'kotlin.collections.any' call
      var tmp_9;
      if (isInterface(tmp0_0, Collection)) {
        tmp_9 = tmp0_0.l();
      } else {
        tmp_9 = false;
      }
      if (tmp_9) {
        tmp$ret$6 = false;
        break $l$block_2;
      }
      var _iterator__ex2g4s_0 = tmp0_0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        if (element_0.kp_1 && (element_0.cp_1 === last_0(this.pr_1.wp_1).cp_1 || this.vr_1.r(get_entries().j(element_0.cp_1).pf_1))) {
          tmp$ret$6 = true;
          break $l$block_2;
        }
      }
      tmp$ret$6 = false;
    }
    tmp_6 = tmp$ret$6;
  } else {
    tmp_6 = false;
  }
  tmp_5.wr_1 = tmp_6;
  var tmp_10 = this;
  var tmp_11;
  if (this.or_1 == null || this.pr_1 == null) {
    tmp_11 = emptyList();
  } else {
    // Inline function 'kotlin.collections.filter' call
    var tmp0_1 = this.or_1.wp_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = tmp0_1.g();
    while (_iterator__ex2g4s_1.h()) {
      var element_1 = _iterator__ex2g4s_1.i();
      if (element_1.jp_1 >= 0 && this.pr_1.wp_1.j(element_1.cp_1).jp_1 > (element_1.jp_1 + 12 | 0)) {
        destination.f(element_1);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
    var _iterator__ex2g4s_2 = destination.g();
    while (_iterator__ex2g4s_2.h()) {
      var item = _iterator__ex2g4s_2.i();
      var tmp$ret$13 = get_entries().j(item.cp_1).pf_1;
      destination_0.f(tmp$ret$13);
    }
    tmp_11 = destination_0;
  }
  tmp_10.xr_1 = tmp_11;
  var tmp_12 = this;
  var tmp_13;
  var tmp_14;
  var tmp_15;
  if (this.rr_1 || this.sr_1) {
    tmp_15 = true;
  } else {
    // Inline function 'kotlin.collections.isNotEmpty' call
    tmp_15 = !this.tr_1.l();
  }
  if (tmp_15) {
    tmp_14 = true;
  } else {
    // Inline function 'kotlin.collections.isNotEmpty' call
    tmp_14 = !this.vr_1.l();
  }
  if (tmp_14) {
    tmp_13 = true;
  } else {
    // Inline function 'kotlin.collections.isNotEmpty' call
    tmp_13 = !this.xr_1.l();
  }
  tmp_12.yr_1 = tmp_13;
  var tmp_16 = this;
  var tmp0_safe_receiver = this.pr_1;
  var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.xp_1;
  var tmp_17;
  if (tmp1_safe_receiver == null) {
    tmp_17 = null;
  } else {
    // Inline function 'kotlin.collections.count' call
    var count = 0;
    var inductionVariable = 0;
    var last = tmp1_safe_receiver.length;
    while (inductionVariable < last) {
      var element_2 = tmp1_safe_receiver[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (element_2 >= 0) {
        count = count + 1 | 0;
      }
    }
    tmp_17 = count;
  }
  tmp_16.zr_1 = tmp_17 === 9;
}
var static_init_called_5;
function static_init_5() {
  if (static_init_called_5)
    return Unit_instance;
  static_init_called_5 = true;
  Kind_KEYS_instance = new Kind_1('KEYS', 0);
  Kind_PAD_instance = new Kind_1('PAD', 1);
  Kind_TOUCH_instance = new Kind_1('TOUCH', 2);
}
var Kind_KEYS_instance;
var Kind_PAD_instance;
var Kind_TOUCH_instance;
function Kind_1(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Stick(id, x, y) {
  this.is_1 = id;
  this.js_1 = x;
  this.ks_1 = y;
  this.ls_1 = 0.0;
  this.ms_1 = 0.0;
}
function steady($this, turn) {
  // Inline function 'kotlin.mod' call
  var r = (turn - ($this.ck_1 - 1 | 0) + 16 / 2.0) % 16;
  var tmp;
  var tmp_0;
  if (!(r === 0.0)) {
    // Inline function 'kotlin.math.sign' call
    var tmp_1 = sign(r);
    // Inline function 'kotlin.math.sign' call
    tmp_0 = !(tmp_1 === sign(16));
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = r + 16;
  } else {
    tmp = r;
  }
  var off = tmp - 16 / 2.0;
  var tmp_2;
  var tmp_3;
  if ($this.ck_1 > 0) {
    // Inline function 'kotlin.math.abs' call
    tmp_3 = Math.abs(off) < 0.75;
  } else {
    tmp_3 = false;
  }
  if (tmp_3) {
    tmp_2 = $this.ck_1;
  } else {
    // Inline function 'kotlin.mod' call
    var r_0 = roundToInt(turn) % 16 | 0;
    tmp_2 = (r_0 + (16 & ((r_0 ^ 16) & (r_0 | (-r_0 | 0))) >> 31) | 0) + 1 | 0;
  }
  return tmp_2;
}
function gamepads($this) {
  var tmp;
  try {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = window.navigator.getGamepads();
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.emptyArray' call
      tmp_0 = [];
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    tmp = tmp_0;
  } catch ($p) {
    var tmp_1;
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      // Inline function 'kotlin.emptyArray' call
      tmp_1 = [];
    } else {
      throw $p;
    }
    tmp = tmp_1;
  }
  return tmp;
}
function axis($this, codes) {
  var tmp;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.any' call
    var inductionVariable = 0;
    var last = codes.length;
    while (inductionVariable < last) {
      var element = codes[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if ($this.jk_1.r(element)) {
        tmp$ret$0 = true;
        break $l$block;
      }
    }
    tmp$ret$0 = false;
  }
  if (tmp$ret$0) {
    tmp = 1.0;
  } else {
    tmp = 0.0;
  }
  return tmp;
}
function Companion_23() {
  Companion_instance_23 = this;
  this.ns_1 = 4;
  this.os_1 = 8;
  this.ps_1 = 9;
  this.qs_1 = 0.25;
  this.rs_1 = setOf_0(['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD']);
  this.ss_1 = setOf_0(['INPUT', 'SELECT']);
  this.ts_1 = setOf_0(['Space', 'Enter', 'KeyJ', 'KeyX']);
}
var Companion_instance_23;
function Companion_getInstance_23() {
  if (Companion_instance_23 == null)
    new Companion_23();
  return Companion_instance_23;
}
function Input$lambda(this$0) {
  return function (it) {
    this$0.ik_1 = 0;
    return Unit_instance;
  };
}
function Input$lambda_0(this$0) {
  return function (e) {
    if (!(e instanceof KeyboardEvent))
      THROW_CCE();
    var tmp;
    var tmp_0 = Companion_getInstance_23().ss_1;
    var tmp_1 = e.target;
    var tmp0_safe_receiver = tmp_1 instanceof HTMLElement ? tmp_1 : null;
    if (contains(tmp_0, tmp0_safe_receiver == null ? null : tmp0_safe_receiver.tagName)) {
      return Unit_instance;
    }
    var tmp_2;
    if (Companion_getInstance_23().rs_1.r(e.code) || Companion_getInstance_23().ts_1.r(e.code)) {
      var tmp_3;
      if (Companion_getInstance_23().ts_1.r(e.code)) {
        var tmp_4 = e.target;
        var tmp1_safe_receiver = tmp_4 instanceof HTMLElement ? tmp_4 : null;
        tmp_3 = (tmp1_safe_receiver == null ? null : tmp1_safe_receiver.tagName) === 'BUTTON';
      } else {
        tmp_3 = false;
      }
      if (tmp_3)
        return Unit_instance;
      e.preventDefault();
      this$0.bk_1 = Kind_KEYS_getInstance();
      if (!e.repeat && Companion_getInstance_23().ts_1.r(e.code))
        this$0.kk_1 = true;
      var tmp0 = this$0.jk_1;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = e.code;
      tmp0.f(element);
      tmp_2 = Unit_instance;
    }
    return Unit_instance;
  };
}
function Input$lambda_1(this$0) {
  return function (it) {
    var tmp0 = this$0.jk_1;
    // Inline function 'kotlin.collections.minusAssign' call
    var element = (it instanceof KeyboardEvent ? it : THROW_CCE()).code;
    tmp0.p2(element);
    return Unit_instance;
  };
}
function Input$lambda_2(this$0) {
  return function (it) {
    this$0.jk_1.s2();
    return Unit_instance;
  };
}
function Input$lambda_3(this$0) {
  return function (e) {
    if (!(e instanceof PointerEvent))
      THROW_CCE();
    var tmp;
    if (e.pointerType === 'mouse') {
      return Unit_instance;
    }
    e.preventDefault();
    this$0.bk_1 = Kind_TOUCH_getInstance();
    var tmp_0;
    if (e.clientX < window.innerWidth * 0.55 && this$0.lk_1 == null) {
      this$0.lk_1 = new Stick(e.pointerId, e.clientX, e.clientY);
      this$0.nk_1.style.left = '' + e.clientX + 'px';
      this$0.nk_1.style.top = '' + e.clientY + 'px';
      this$0.nk_1.hidden = false;
      tmp_0 = Unit_instance;
    } else {
      this$0.mk_1 = e.pointerId;
      this$0.kk_1 = true;
      tmp_0 = Unit_instance;
    }
    return Unit_instance;
  };
}
function Input$lambda_4(this$0) {
  return function (e) {
    if (!(e instanceof PointerEvent))
      THROW_CCE();
    var tmp0_safe_receiver = this$0.lk_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver.is_1 === e.pointerId) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_1;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_1 = tmp1_elvis_lhs;
    }
    var s = tmp_1;
    s.ls_1 = e.clientX - s.js_1;
    s.ms_1 = e.clientY - s.ks_1;
    var reach = this$0.nk_1.offsetWidth * 0.39;
    var tmp0 = s.ls_1;
    // Inline function 'kotlin.math.hypot' call
    var y = s.ms_1;
    var far = hypot(tmp0, y);
    var k = far > reach ? reach / far : 1.0;
    var tmp_2 = this$0.nk_1.firstElementChild;
    (tmp_2 instanceof HTMLElement ? tmp_2 : THROW_CCE()).style.transform = 'translate(' + s.ls_1 * k + 'px,' + s.ms_1 * k + 'px)';
    return Unit_instance;
  };
}
function Input$lambda_5(this$0) {
  return function (e) {
    if (!(e instanceof PointerEvent))
      THROW_CCE();
    var tmp;
    var tmp0_safe_receiver = this$0.lk_1;
    if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.is_1) === e.pointerId) {
      this$0.lk_1 = null;
      this$0.nk_1.hidden = true;
      var tmp_0 = this$0.nk_1.firstElementChild;
      (tmp_0 instanceof HTMLElement ? tmp_0 : THROW_CCE()).style.transform = '';
      tmp = Unit_instance;
    }
    var tmp_1;
    if (this$0.mk_1 === e.pointerId) {
      this$0.mk_1 = null;
      tmp_1 = Unit_instance;
    }
    return Unit_instance;
  };
}
function Kind_KEYS_getInstance() {
  static_init_5();
  return Kind_KEYS_instance;
}
function Kind_PAD_getInstance() {
  static_init_5();
  return Kind_PAD_instance;
}
function Kind_TOUCH_getInstance() {
  static_init_5();
  return Kind_TOUCH_instance;
}
function Input() {
  Companion_getInstance_23();
  this.bk_1 = window.matchMedia('(pointer: coarse)').matches ? Kind_TOUCH_getInstance() : Kind_KEYS_getInstance();
  this.ck_1 = 0;
  this.dk_1 = false;
  this.ek_1 = false;
  this.fk_1 = false;
  this.gk_1 = false;
  this.hk_1 = false;
  this.ik_1 = 0;
  var tmp = this;
  // Inline function 'kotlin.collections.mutableSetOf' call
  tmp.jk_1 = LinkedHashSet_init_$Create$();
  this.kk_1 = false;
  this.lk_1 = null;
  this.mk_1 = null;
  var tmp_0 = this;
  var tmp_1 = document.getElementById('stick');
  tmp_0.nk_1 = tmp_1 instanceof HTMLElement ? tmp_1 : THROW_CCE();
  var _iterator__ex2g4s = listOf_0(['keydown', 'pointerdown', 'pointermove', 'wheel']).g();
  while (_iterator__ex2g4s.h()) {
    var e = _iterator__ex2g4s.i();
    var tmp_2 = window;
    tmp_2.addEventListener(e, Input$lambda(this));
  }
  var tmp_3 = window;
  tmp_3.addEventListener('keydown', Input$lambda_0(this));
  var tmp_4 = window;
  tmp_4.addEventListener('keyup', Input$lambda_1(this));
  var tmp_5 = window;
  tmp_5.addEventListener('blur', Input$lambda_2(this));
  var tmp_6 = document.getElementById('touch');
  var pad = tmp_6 instanceof HTMLElement ? tmp_6 : THROW_CCE();
  pad.addEventListener('pointerdown', Input$lambda_3(this));
  pad.addEventListener('pointermove', Input$lambda_4(this));
  var _iterator__ex2g4s_0 = listOf_0(['pointerup', 'pointercancel']).g();
  while (_iterator__ex2g4s_0.h()) {
    var end = _iterator__ex2g4s_0.i();
    var tmp_7 = window;
    tmp_7.addEventListener(end, Input$lambda_5(this));
  }
  this.ok_1 = 0;
}
protoOf(Input).fm = function () {
  var before = this.dk_1;
  var dx = axis(this, ['ArrowRight', 'KeyD']) - axis(this, ['ArrowLeft', 'KeyA']);
  var dy = axis(this, ['ArrowDown', 'KeyS']) - axis(this, ['ArrowUp', 'KeyW']);
  var tmp = this;
  var tmp_0;
  var tmp0 = this.jk_1;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp_1;
    if (isInterface(tmp0, Collection)) {
      tmp_1 = tmp0.l();
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (Companion_getInstance_23().ts_1.r(element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  if (tmp$ret$0) {
    tmp_0 = true;
  } else {
    tmp_0 = !(this.mk_1 == null);
  }
  tmp.dk_1 = tmp_0;
  var tmp0_safe_receiver = this.lk_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var tmp0_0 = tmp0_safe_receiver.ls_1;
    // Inline function 'kotlin.math.hypot' call
    var y = tmp0_safe_receiver.ms_1;
    if (hypot(tmp0_0, y) > 12) {
      dx = tmp0_safe_receiver.ls_1;
      dy = tmp0_safe_receiver.ms_1;
    }
  }
  var on = false;
  var out = false;
  var indexedObject = gamepads(this);
  var inductionVariable = 0;
  var last = indexedObject.length;
  $l$loop: while (inductionVariable < last) {
    var p = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (p == null)
      continue $l$loop;
    // Inline function 'kotlin.js.unsafeCast' call
    var held = p.buttons;
    var tmp_2 = p.axes[0];
    var tmp1_elvis_lhs = (!(tmp_2 == null) ? typeof tmp_2 === 'number' : false) ? tmp_2 : null;
    var x = tmp1_elvis_lhs == null ? 0.0 : tmp1_elvis_lhs;
    var tmp_3 = p.axes[1];
    var tmp2_elvis_lhs = (!(tmp_3 == null) ? typeof tmp_3 === 'number' : false) ? tmp_3 : null;
    var y_0 = tmp2_elvis_lhs == null ? 0.0 : tmp2_elvis_lhs;
    if (held.length > 15) {
      var tmp_4 = held[14].pressed;
      if ((!(tmp_4 == null) ? typeof tmp_4 === 'boolean' : false) ? tmp_4 : THROW_CCE())
        x = -1.0;
      var tmp_5 = held[15].pressed;
      if ((!(tmp_5 == null) ? typeof tmp_5 === 'boolean' : false) ? tmp_5 : THROW_CCE())
        x = 1.0;
      var tmp_6 = held[12].pressed;
      if ((!(tmp_6 == null) ? typeof tmp_6 === 'boolean' : false) ? tmp_6 : THROW_CCE())
        y_0 = -1.0;
      var tmp_7 = held[13].pressed;
      if ((!(tmp_7 == null) ? typeof tmp_7 === 'boolean' : false) ? tmp_7 : THROW_CCE())
        y_0 = 1.0;
    }
    var tmp0_1 = x;
    // Inline function 'kotlin.math.hypot' call
    var y_1 = y_0;
    if (hypot(tmp0_1, y_1) > (this.ck_1 > 0 ? 0.25 : 0.35)) {
      dx = x;
      dy = y_0;
      this.bk_1 = Kind_PAD_getInstance();
    }
    if (held.length > 9) {
      var tmp_8;
      if (out) {
        tmp_8 = true;
      } else {
        var tmp_9 = held[8].pressed;
        tmp_8 = (!(tmp_9 == null) ? typeof tmp_9 === 'boolean' : false) ? tmp_9 : THROW_CCE();
      }
      out = tmp_8;
      var tmp_10;
      if (on) {
        tmp_10 = true;
      } else {
        var tmp_11 = held[9].pressed;
        tmp_10 = (!(tmp_11 == null) ? typeof tmp_11 === 'boolean' : false) ? tmp_11 : THROW_CCE();
      }
      on = tmp_10;
    }
    var tmp0_2 = get_indices(held);
    var tmp$ret$7;
    $l$block_2: {
      // Inline function 'kotlin.collections.any' call
      var tmp_12;
      if (isInterface(tmp0_2, Collection)) {
        tmp_12 = tmp0_2.l();
      } else {
        tmp_12 = false;
      }
      if (tmp_12) {
        tmp$ret$7 = false;
        break $l$block_2;
      }
      var inductionVariable_0 = tmp0_2.v_1;
      var last_0 = tmp0_2.w_1;
      if (inductionVariable_0 <= last_0)
        do {
          var element_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var it = element_0;
          var tmp_13;
          if (!(12 <= it ? it <= 15 : false) && !(it === 8) && !(it === 9)) {
            var tmp_14 = held[it].pressed;
            tmp_13 = (!(tmp_14 == null) ? typeof tmp_14 === 'boolean' : false) ? tmp_14 : THROW_CCE();
          } else {
            tmp_13 = false;
          }
          if (tmp_13) {
            tmp$ret$7 = true;
            break $l$block_2;
          }
        }
         while (!(element_0 === last_0));
      tmp$ret$7 = false;
    }
    if (tmp$ret$7) {
      this.dk_1 = true;
      this.bk_1 = Kind_PAD_getInstance();
    }
  }
  this.fk_1 = (on && !this.hk_1);
  this.gk_1 = (out && !this.hk_1);
  this.hk_1 = on || out;
  if (this.hk_1)
    this.bk_1 = Kind_PAD_getInstance();
  var tmp_15;
  if (dx === 0.0 && dy === 0.0) {
    tmp_15 = 0;
  } else {
    var tmp0_3 = dy;
    // Inline function 'kotlin.math.atan2' call
    var x_0 = dx;
    var tmp$ret$9 = Math.atan2(tmp0_3, x_0);
    tmp_15 = steady(this, tmp$ret$9 * 16 / (2 * 3.141592653589793));
  }
  var to = tmp_15;
  this.ok_1 = this.ok_1 + 1 | 0;
  if (!(to === this.ck_1) && (to === 0 || this.ck_1 === 0 || this.ok_1 >= 4)) {
    this.ck_1 = to;
    this.ok_1 = 0;
  }
  var twice = this.kk_1 && before;
  if (this.kk_1)
    this.dk_1 = !twice;
  this.ek_1 = (this.dk_1 && !before);
  this.ik_1 = this.ck_1 > 0 || this.dk_1 || this.fk_1 || this.gk_1 ? 0 : this.ik_1 + 1 | 0;
  this.kk_1 = twice;
};
function main() {
  // Inline function 'kotlin.js.asDynamic' call
  var pages = window.navigator.serviceWorker;
  try {
    if (pages != undefined) {
      pages.register('worker.js').catch(main$lambda);
    }
  } catch ($p) {
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
    } else {
      throw $p;
    }
  }
  var app = new App();
  var screen = new Screen(app);
  var last = {_v: window.performance.now()};
  var owed = {_v: 0.0};
  var tmp = window;
  tmp.requestAnimationFrame(main$loop$ref(owed, last, app, screen));
}
function main$loop$ref($owed, $last, $app, $screen) {
  return constructCallableReference(function (p0) {
    main$loop($owed, $last, $app, $screen, p0);
    return Unit_instance;
  }, 1, 0, 1, 'loop', [$owed, $last, $app, $screen]);
}
function main$lambda(_unused_var__etf5q3) {
  return Unit_instance;
}
function main$loop(owed, last, app, screen, now) {
  // Inline function 'kotlin.comparisons.minOf' call
  var a = owed._v + (now - last._v) * 60 / 1000;
  owed._v = Math.min(a, 5.0);
  last._v = now;
  while (owed._v >= 1) {
    owed._v = owed._v - 1;
    app.ij();
  }
  screen.kt(now / 1000);
  var tmp = window;
  tmp.requestAnimationFrame(main$loop$ref(owed, last, app, screen));
}
function mainWrapper() {
  main();
}
function get_TINTS() {
  _init_properties_Pen_kt__he9ip3();
  return TINTS;
}
var TINTS;
function get_PAIRS() {
  _init_properties_Pen_kt__he9ip3();
  return PAIRS;
}
var PAIRS;
function canvas(width, height) {
  _init_properties_Pen_kt__he9ip3();
  var tmp = document.createElement('canvas');
  // Inline function 'kotlin.also' call
  var this_0 = tmp instanceof HTMLCanvasElement ? tmp : THROW_CCE();
  this_0.width = width;
  this_0.height = height;
  return this_0;
}
function pen(_this__u8e3s4) {
  _init_properties_Pen_kt__he9ip3();
  var tmp = _this__u8e3s4.getContext('2d');
  return tmp instanceof CanvasRenderingContext2D ? tmp : THROW_CCE();
}
function oval(_this__u8e3s4, x, y, rx, ry) {
  ry = ry === VOID ? rx : ry;
  _init_properties_Pen_kt__he9ip3();
  _this__u8e3s4.moveTo(x + rx, y);
  _this__u8e3s4.ellipse(x, y, rx, ry, 0.0, 0.0, 2 * 3.141592653589793);
}
function box(_this__u8e3s4, x, y, w, h, r) {
  r = r === VOID ? 0.0 : r;
  _init_properties_Pen_kt__he9ip3();
  if (r === 0.0) {
    _this__u8e3s4.rect(x, y, w, h);
  } else {
    _this__u8e3s4.moveTo(x + r, y);
    _this__u8e3s4.arcTo(x + w, y, x + w, y + h, r);
    _this__u8e3s4.arcTo(x + w, y + h, x, y + h, r);
    _this__u8e3s4.arcTo(x, y + h, x, y, r);
    _this__u8e3s4.arcTo(x, y, x + w, y, r);
    _this__u8e3s4.closePath();
  }
}
function corners(_this__u8e3s4, at) {
  _init_properties_Pen_kt__he9ip3();
  var nestedLast = at.length - 1 | 0;
  var inductionVariable = 0;
  var last = getProgressionLastElement(0, nestedLast, 2);
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 2 | 0;
      if (i === 0) {
        _this__u8e3s4.moveTo(at[0], at[1]);
      } else {
        _this__u8e3s4.lineTo(at[i], at[i + 1 | 0]);
      }
    }
     while (!(i === last));
  _this__u8e3s4.closePath();
}
function mark(_this__u8e3s4, pair, r) {
  _init_properties_Pen_kt__he9ip3();
  var tmp;
  switch (pair) {
    case 0:
      oval(_this__u8e3s4, 0.0, 0.0, r);
      tmp = Unit_instance;
      break;
    case 1:
      corners(_this__u8e3s4, new Float64Array([0.0, -r * 1.15, r * 1.1, r * 0.8, -r * 1.1, r * 0.8]));
      tmp = Unit_instance;
      break;
    case 2:
      box(_this__u8e3s4, -r * 0.9, -r * 0.9, r * 1.8, r * 1.8);
      tmp = Unit_instance;
      break;
    default:
      corners(_this__u8e3s4, new Float64Array([0.0, -r * 1.25, r * 1.1, 0.0, 0.0, r * 1.25, -r * 1.1, 0.0]));
      tmp = Unit_instance;
      break;
  }
  return tmp;
}
var properties_initialized_Pen_kt_r86q1j;
function _init_properties_Pen_kt__he9ip3() {
  if (!properties_initialized_Pen_kt_r86q1j) {
    properties_initialized_Pen_kt_r86q1j = true;
    TINTS = listOf_0(['#f5822a', '#27a567', '#2979e6', '#8d55d8', '#ea4397']);
    PAIRS = listOf_0(['#12a5a5', '#c0469b', '#6b7f1f', '#4d63d8']);
  }
}
function paint($this, on, f, paths, line, live) {
  // Inline function 'kotlin.run' call
  on.drawImage($this.to_1, 0.0, 0.0);
  on.save();
  on.scale($this.jo_1, $this.jo_1);
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  on.lineJoin = 'round';
  var middle = 1080 / 2.0;
  var tmp;
  if (live) {
    tmp = 'Nine Seconds';
  } else {
    // Inline function 'kotlin.collections.count' call
    var count = 0;
    var indexedObject = f.xp_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (element >= 0) {
        count = count + 1 | 0;
      }
    }
    tmp = '' + count + ' of 9';
  }
  title(on, tmp, middle, 176.0, live ? 150 : 170, '#ffd23f', 30.0);
  title(on, joinToString_0(listOfNotNull_0([$this.fo_1.jm(), $this.go_1]), ' '), middle, 250.0, 60, '#fff8ea', 14.0, 1080 - 90.0);
  on.font = '800 34px Figtree';
  on.fillStyle = '#fff';
  on.fillText(line, middle, 312.0);
  $this.ho_1.bu(on, $this.qo_1, 374.0, $this.po_1, f, paths, live);
  var bottom = 1165.0;
  var step = $this.io_1 == null ? 200.0 : 148.0;
  var first = $this.io_1 == null ? middle - 2 * step : 95.0;
  var _iterator__ex2g4s = get_entries().g();
  while (_iterator__ex2g4s.h()) {
    var who = _iterator__ex2g4s.i();
    var x = first + who.w1_1 * step;
    // Inline function 'nine.web.at' call
    on.save();
    on.translate(x, bottom);
    if (!(150.0 === 1.0)) {
      on.scale(150.0, 150.0);
    }
    runner(on, who.w1_1, 128, 0.0, false);
    on.restore();
    title(on, who.pf_1, x, bottom + 54, 44, get_TINTS().j(who.w1_1), 8.0);
    var tmp0 = get_indices_0(f.yp_1);
    var tmp$ret$9;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.l();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$9 = 0;
        break $l$block;
      }
      var count_0 = 0;
      var inductionVariable_0 = tmp0.v_1;
      var last_0 = tmp0.w_1;
      if (inductionVariable_0 <= last_0)
        do {
          var element_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var it = element_0;
          if (f.xp_1[it] >= 0 && f.yp_1[it] === who.w1_1) {
            count_0 = count_0 + 1 | 0;
            checkCountOverflow(count_0);
          }
        }
         while (!(element_0 === last_0));
      tmp$ret$9 = count_0;
    }
    var lit = tmp$ret$9;
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < lit)
      do {
        var k = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var tmp2 = x + (k - (lit - 1 | 0) / 2.0) * 34;
        // Inline function 'nine.web.at' call
        var y = bottom + 92;
        on.save();
        on.translate(tmp2, y);
        if (!(1.0 === 1.0)) {
          on.scale(1.0, 1.0);
        }
        // Inline function 'nine.web.inked' call
        on.beginPath();
        oval(on, 0.0, 0.0, 12.0);
        on.fillStyle = '#ffd23f';
        on.fill();
        on.strokeStyle = '#1b2140';
        on.lineWidth = 5.0;
        on.stroke();
        on.restore();
      }
       while (inductionVariable_1 < lit);
  }
  on.restore();
  return Unit_instance;
}
function Companion_24() {
  this.cu_1 = 1080;
  this.du_1 = 1350;
  this.eu_1 = 374.0;
}
var Companion_instance_24;
function Companion_getInstance_24() {
  return Companion_instance_24;
}
function Poster(run, cause, stage, code, scale) {
  scale = scale === VOID ? 1.0 : scale;
  this.fo_1 = run;
  this.go_1 = cause;
  this.ho_1 = stage;
  this.io_1 = code;
  this.jo_1 = scale;
  this.ko_1 = get_MAPS().j(this.fo_1.qh_1.ff_1);
  this.lo_1 = new Reel(this.ko_1, this.fo_1.qh_1.hf_1);
  this.mo_1 = this.lo_1.fu();
  this.no_1 = this.lo_1.lq();
  var tmp = this;
  var tmp0_safe_receiver = boast(Companion_instance_12.yd(this.ko_1, this.fo_1.qh_1.hf_1));
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : told(tmp0_safe_receiver);
  tmp.oo_1 = tmp1_elvis_lhs == null ? 'Nine lanterns, still waiting' : tmp1_elvis_lhs;
  this.po_1 = (1080 - 70.0) / this.ko_1.db_1;
  this.qo_1 = (1080 - this.ko_1.db_1 * this.po_1) / 2;
  this.ro_1 = numberToInt(1080 * this.jo_1);
  this.so_1 = numberToInt(1350 * this.jo_1);
  var tmp_0 = this;
  // Inline function 'kotlin.also' call
  var this_0 = canvas(this.ro_1, this.so_1);
  // Inline function 'kotlin.run' call
  var $this$run = pen(this_0);
  var sky = $this$run.createLinearGradient(0.0, 0.0, 0.0, this.so_1);
  var _iterator__ex2g4s = listOf_0([to(0.0, '#1a1c4e'), to(0.5, '#5a4a9c'), to(0.8, '#e58a8a'), to(1.0, '#ffc98a')]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var at = _destruct__k2r9zo.y7();
    var color = _destruct__k2r9zo.z7();
    sky.addColorStop(at, color);
  }
  $this$run.fillStyle = sky;
  $this$run.fillRect(0.0, 0.0, this.ro_1, this.so_1);
  var random = Random_0(9);
  $this$run.fillStyle = 'rgba(255,255,255,.8)';
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 70)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      $this$run.fillRect(random.v8() * this.ro_1, random.v8() * 420 * this.jo_1, 3 * this.jo_1, 3 * this.jo_1);
    }
     while (inductionVariable < 70);
  $this$run.drawImage(this.ho_1.gu(this.ko_1, $this$run, this.qo_1 * this.jo_1, 374.0 * this.jo_1, this.po_1 * this.jo_1), 0.0, 0.0);
  if (!(this.io_1 == null)) {
    // Inline function 'kotlin.js.asDynamic' call
    $this$run.imageSmoothingEnabled = false;
    var tmp_1 = this.io_1.width;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = numberToInt(262 * this.jo_1) / this.io_1.width | 0;
    var tmp$ret$7 = Math.max(1, b);
    var side = imul_0(tmp_1, tmp$ret$7);
    $this$run.drawImage(this.io_1, (this.ro_1 - numberToInt(45 * this.jo_1) | 0) - side | 0, (this.so_1 - numberToInt(62 * this.jo_1) | 0) - side | 0, side, side);
  }
  $this$run.scale(this.jo_1, this.jo_1);
  $this$run.font = '800 34px Figtree';
  $this$run.fillStyle = '#1b2140';
  // Inline function 'org.w3c.dom.LEFT' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  $this$run.textAlign = 'left';
  $this$run.fillText('Nine Seconds, ' + this.ko_1.ab_1, 45.0, 1350 - 30.0);
  // Inline function 'org.w3c.dom.RIGHT' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  $this$run.textAlign = 'right';
  $this$run.fillText('Can you beat it?', 1080 - 45.0, 1350 - 30.0);
  tmp_0.to_1 = this_0;
  var tmp_2 = this;
  var tmp_3;
  if (this.lo_1.qq().zp_1) {
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = max(this.lo_1.qq().xp_1) + 120 | 0;
    tmp_3 = Math.min(540, b_0);
  } else {
    tmp_3 = 540;
  }
  tmp_2.uo_1 = tmp_3;
}
protoOf(Poster).vo = function (on) {
  return paint(this, on, this.mo_1, this.no_1, this.oo_1, false);
};
protoOf(Poster).xo = function (on, tick) {
  var f = this.ap(tick);
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_0 = this.no_1;
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var index = 0;
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var who = checkIndexOverflow(_unary__edvuaz);
    var tmp$ret$2 = plus(take(item, (tick / 6 | 0) + 1 | 0), to(f.wp_1.j(who).dp_1, f.wp_1.j(who).ep_1));
    destination.f(tmp$ret$2);
  }
  var paths = destination;
  // Inline function 'kotlin.collections.count' call
  var count = 0;
  var indexedObject = f.xp_1;
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var element = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (element >= 0) {
      count = count + 1 | 0;
    }
  }
  var tmp = count;
  var tmp_0;
  if (f.zp_1) {
    tmp_0 = max(f.xp_1);
  } else {
    // Inline function 'kotlin.comparisons.minOf' call
    tmp_0 = Math.min(tick, 539);
  }
  paint(this, on, f, paths, '' + tmp + ' lit, ' + seconds(539 - tmp_0 | 0) + ' s left', true);
};
protoOf(Poster).ap = function (tick) {
  this.lo_1.hs(tick);
  return this.lo_1.xk();
};
function title(_this__u8e3s4, text, x, y, size, color, edge, most) {
  most = most === VOID ? 1.7976931348623157E308 : most;
  _this__u8e3s4.font = '' + size + "px 'Lilita One'";
  var wide = _this__u8e3s4.measureText(text).width;
  if (wide > most) {
    _this__u8e3s4.font = '' + size * most / wide + "px 'Lilita One'";
  }
  // Inline function 'org.w3c.dom.CENTER' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  _this__u8e3s4.textAlign = 'center';
  _this__u8e3s4.strokeStyle = '#1b2140';
  _this__u8e3s4.lineWidth = edge;
  _this__u8e3s4.strokeText(text, x, y);
  _this__u8e3s4.fillStyle = color;
  _this__u8e3s4.fillText(text, x, y);
}
function Companion_25() {
  this.hu_1 = 6;
  this.iu_1 = 120;
}
var Companion_instance_25;
function Companion_getInstance_25() {
  return Companion_instance_25;
}
function Reel(map, tracks) {
  this.qk_1 = map;
  this.rk_1 = tracks;
  this.sk_1 = new World(this.qk_1, this.rk_1);
  this.tk_1 = mutableListOf([new Frame(this.sk_1)]);
  this.uk_1 = 0;
}
protoOf(Reel).xk = function () {
  return this.tk_1.j(this.uk_1);
};
protoOf(Reel).xd = function () {
  return this.sk_1.xd();
};
protoOf(Reel).wk = function () {
  return this.xd() || (this.qq().zp_1 && this.qq().vp_1 > (max(this.qq().xp_1) + 120 | 0));
};
protoOf(Reel).qq = function () {
  return last_0(this.tk_1);
};
protoOf(Reel).fs = function () {
  return this.tk_1.j(coerceAtLeast(this.uk_1 - 1 | 0, 0));
};
protoOf(Reel).vk = function () {
  this.sk_1.sd();
  var tmp0 = this.tk_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new Frame(this.sk_1);
  tmp0.f(element);
  this.uk_1 = get_lastIndex_4(this.tk_1);
};
protoOf(Reel).hs = function (tick) {
  this.uk_1 = coerceIn_0(tick, 0, get_lastIndex_4(this.tk_1));
};
protoOf(Reel).fu = function () {
  while (!this.xd())
    this.vk();
  return this.qq().zp_1 ? this.tk_1.j(coerceAtMost(max(this.qq().xp_1) + 12 | 0, get_lastIndex_4(this.tk_1))) : this.qq();
};
protoOf(Reel).nq = function (who) {
  // Inline function 'kotlin.let' call
  var it = this.qq().wp_1.j(who).jp_1;
  var tmp;
  if (it > 0) {
    var tmp0 = this.tk_1.j(it).yp_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.any' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (element === who) {
          tmp$ret$2 = true;
          break $l$block;
        }
      }
      tmp$ret$2 = false;
    }
    tmp = tmp$ret$2;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Reel).mq = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.qq().wp_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.jp_1 >= 0) {
      destination.f(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    var tmp$ret$5 = this.tk_1.j(item.jp_1).wp_1.j(item.cp_1);
    destination_0.f(tmp$ret$5);
  }
  return destination_0;
};
protoOf(Reel).lq = function () {
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_indices_3(this.sk_1.dc_1);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v_1;
  var last = this_0.w_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var i = item;
      // Inline function 'kotlin.collections.filterIndexed' call
      var tmp0 = this.tk_1;
      // Inline function 'kotlin.collections.filterIndexedTo' call
      var destination_0 = ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index = 0;
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var item_0 = _iterator__ex2g4s.i();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        if ((checkIndexOverflow(_unary__edvuaz) % 6 | 0) === 0) {
          destination_0.f(item_0);
        }
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
      var _iterator__ex2g4s_0 = destination_0.g();
      while (_iterator__ex2g4s_0.h()) {
        var item_1 = _iterator__ex2g4s_0.i();
        var tmp$ret$10 = to(item_1.wp_1.j(i).dp_1, item_1.wp_1.j(i).ep_1);
        destination_1.f(tmp$ret$10);
      }
      destination.f(destination_1);
    }
     while (!(item === last));
  return destination;
};
function get_POWERS() {
  _init_properties_Screen_kt__f22s6s();
  return POWERS;
}
var POWERS;
function get_DEEDS() {
  _init_properties_Screen_kt__f22s6s();
  return DEEDS;
}
var DEEDS;
function choose($this, turn) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = listOf_0(['again', 'others', 'next', 'perfect', 'rename']);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (!find_0($this, element).hidden) {
      destination.f(element);
    }
  }
  var all = destination;
  var tmp = $this;
  var tmp0_0 = all.s($this.et_1) + turn | 0;
  // Inline function 'kotlin.mod' call
  var other = all.k();
  var r = tmp0_0 % other | 0;
  var tmp$ret$3 = r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0;
  tmp.et_1 = all.j(tmp$ret$3);
}
function leave($this) {
  var b = find_0($this, 'home');
  var tmp;
  if ($this.us_1.dh_1.equals(Place_GAME_getInstance())) {
    var tmp0_safe_receiver = $this.us_1.lg_1;
    tmp = !equals(tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bi_1, Phase_SHOW_getInstance());
  } else {
    tmp = false;
  }
  var busy = tmp;
  if (busy && !b.classList.contains('sure')) {
    b.classList.add('sure');
    var tmp_0 = window;
    tmp_0.setTimeout(Screen$leave$lambda(b), 3000);
  } else {
    b.classList.remove('sure');
    $this.us_1.zl();
  }
}
function status($this, f, game) {
  var tmp;
  if (f.zp_1) {
    tmp = !((game == null ? null : game.ej()) === true);
  } else {
    tmp = false;
  }
  var won = tmp;
  var left = 540 - (won ? max(f.xp_1) : f.vp_1) | 0;
  var tmp_0;
  if (won) {
    tmp_0 = seconds(left - 1 | 0);
  } else {
    // Inline function 'kotlin.math.ceil' call
    var x = left * 10.0 / 60;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = (Math.ceil(x) / 10).toFixed(1);
    tmp_0 = (!(tmp_1 == null) ? typeof tmp_1 === 'string' : false) ? tmp_1 : THROW_CCE();
  }
  say($this, 'clock', tmp_0);
  var tmp_2 = find_0($this, 'clock');
  var tmp_3;
  if (won) {
    tmp_3 = 'won';
  } else {
    if ((game == null ? null : game.cs()) === true) {
      tmp_3 = 'fast';
    } else {
      if ((game == null ? null : game.ds()) === true) {
        tmp_3 = 'calm';
      } else {
        if (left > 180) {
          tmp_3 = '';
        } else {
          if (left > 60) {
            tmp_3 = 'late';
          } else {
            tmp_3 = 'last';
          }
        }
      }
    }
  }
  tmp_2.className = tmp_3;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = get_indices_0(f.xp_1);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var inductionVariable = tmp0.v_1;
  var last = tmp0.w_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = element;
      if (f.xp_1[it] >= 0) {
        destination.f(element);
      }
    }
     while (!(element === last));
  // Inline function 'kotlin.collections.sortedBy' call
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_4 = Screen$status$lambda(f);
  var tmp$ret$6 = new sam$kotlin_Comparator$0_1(tmp_4);
  // Inline function 'kotlin.collections.map' call
  var this_0 = sortedWith(destination, tmp$ret$6);
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$9 = f.yp_1[item];
    destination_0.f(tmp$ret$9);
  }
  var by = destination_0;
  var goal = game == null ? null : $this.us_1.ch_1;
  var iterator = $this.at_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var li = iterator.i();
    li.hidden = i >= f.xp_1.length;
    li.classList.toggle('lit', i < by.k());
    li.classList.toggle('goal', !(goal == null) && i === (goal.lj() - 1 | 0));
    if (i < by.k()) {
      li.style.setProperty('--by', get_TINTS().j(by.j(i)));
    }
  }
  var tmp_5;
  if (goal == null) {
    tmp_5 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_5 = goal.lj() === 9 ? 'To beat: 9 with ' + seconds(goal.im()) + '\xA0s left' : 'To beat: ' + goal.lj() + ' by ' + goal.jm();
  }
  var tmp4_elvis_lhs = tmp_5;
  var tmp_6;
  if (tmp4_elvis_lhs == null) {
    var tmp_7;
    var tmp_8;
    var tmp_9;
    if ((game == null ? null : game.ci_1) === 0) {
      tmp_9 = game.bi_1.equals(Phase_READY_getInstance());
    } else {
      tmp_9 = false;
    }
    if (tmp_9) {
      tmp_8 = !game.ej();
    } else {
      tmp_8 = false;
    }
    if (tmp_8) {
      tmp_7 = rooftop_0($this, $this.us_1.rg_1);
    } else {
      tmp_7 = '';
    }
    tmp_6 = tmp_7;
  } else {
    tmp_6 = tmp4_elvis_lhs;
  }
  say($this, 'target', tmp_6);
  var iterator_0 = $this.bt_1.g();
  var index_0 = 0;
  while (iterator_0.h()) {
    var i_0 = index_0;
    index_0 = index_0 + 1 | 0;
    var li_0 = iterator_0.i();
    li_0.hidden = i_0 >= f.up_1.hb_1.k();
    var tmp_10 = li_0.classList;
    tmp_10.toggle('now', i_0 === (game == null ? null : game.ci_1));
    li_0.classList.toggle('ran', game == null || game.ci_1 < 0 || i_0 < game.ci_1);
    var tmp_11 = li_0.classList;
    var tmp7_safe_receiver = getOrNull_0(f.wp_1, i_0);
    var tmp8_elvis_lhs = tmp7_safe_receiver == null ? null : tmp7_safe_receiver.jp_1;
    tmp_11.toggle('out', (tmp8_elvis_lhs == null ? -1 : tmp8_elvis_lhs) >= 0);
  }
}
function telling($this, game) {
  var on = (game == null ? null : game.bs()) === true;
  find_0($this, 'moment').hidden = !on;
  if (on) {
    say($this, 'moment', told(ensureNotNull(game.ui_1)) + '!');
  }
}
function call($this, game) {
  var on = game.bi_1.equals(Phase_REWIND_getInstance());
  find_0($this, 'call').hidden = !on;
  if (on) {
    var tmp;
    if (game.pi_1) {
      tmp = get_entries().j(game.ci_1);
    } else if (game.ej() && !game.wk()) {
      tmp = Runner_SPAN_getInstance();
    } else {
      // Inline function 'kotlin.takeIf' call
      var this_0 = getOrNull_0(get_entries(), game.ci_1 + 1 | 0);
      var tmp_0;
      if (!game.wk()) {
        tmp_0 = this_0;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var next = tmp;
    var me = get_entries().j(game.ci_1).pf_1;
    var tmp0 = get_indices_3($this.us_1.xk().up_1.gb_1);
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp_1;
      if (isInterface(tmp0, Collection)) {
        tmp_1 = tmp0.l();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$2 = 0;
        break $l$block;
      }
      var count = 0;
      var inductionVariable = tmp0.v_1;
      var last = tmp0.w_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (game.lr().xp_1[it] >= 0) {
            count = count + 1 | 0;
            checkCountOverflow(count);
          }
        }
         while (!(element === last));
      tmp$ret$2 = count;
    }
    var lit = tmp$ret$2;
    say($this, 'call-next', game.pi_1 ? 'Once more!' : game.wk() ? 'You were both of them!' : game.ej() ? 'Back in time!' : game.ki_1.rr_1 ? 'An owl saw ' + names_0(plus(game.ki_1.vr_1, me)) + '!' : game.cj() ? '' + lit + ' of 9' : next == null ? 'Now all five at once!' : 'Next: ' + next.pf_1);
    var tmp_2;
    if (game.pi_1 && game.ci_1 === 0) {
      tmp_2 = me + ' has two matches, so light both lanterns.';
    } else {
      if (game.pi_1) {
        tmp_2 = (lit === ($this.us_1.xk().up_1.gb_1.k() - 1 | 0) ? 'One lantern is' : 'Two lanterns are') + ' still dark across the gap.';
      } else {
        if (game.wk()) {
          tmp_2 = 'Now five runners, nine lanterns, nine seconds.';
        } else {
          if (game.ej()) {
            tmp_2 = me + ' does it all again. Now you are ' + ensureNotNull(next).pf_1 + '.';
          } else {
            if (game.ki_1.wr_1 && game.ki_1.rr_1) {
              tmp_2 = me + '\u2019s dummy made the owl look there. Stay out of the light, even when you are done.';
            } else {
              if (game.ki_1.qr_1) {
                tmp_2 = me + '\u2019s lanterns went out. Stay out of the light, even when you are done.';
              } else {
                if (game.ki_1.rr_1) {
                  tmp_2 = 'Stay out of the light, even when you are done.';
                } else {
                  if (game.ki_1.wr_1) {
                    tmp_2 = 'But ' + me + '\u2019s dummy made an owl look at ' + names_0(game.ki_1.vr_1) + '.';
                  } else {
                    // Inline function 'kotlin.collections.isNotEmpty' call
                    if (!game.ki_1.vr_1.l()) {
                      tmp_2 = 'But this time an owl saw ' + names_0(game.ki_1.vr_1) + '.';
                    } else {
                      // Inline function 'kotlin.collections.isNotEmpty' call
                      if (!game.ki_1.xr_1.l()) {
                        tmp_2 = names_0(game.ki_1.xr_1) + ' got a little further. Then an owl saw them after all.';
                      } else {
                        if (game.ki_1.ur_1) {
                          tmp_2 = 'All nine are lit, so the owls fell asleep. ' + names_0(game.ki_1.tr_1) + ' ' + (game.ki_1.tr_1.k() === 1 ? 'is' : 'are') + ' safe!';
                        } else {
                          // Inline function 'kotlin.collections.isNotEmpty' call
                          if (!game.ki_1.tr_1.l()) {
                            tmp_2 = 'You saved ' + names_0(game.ki_1.tr_1) + ' from the owl!';
                          } else {
                            if (game.ki_1.sr_1) {
                              // Inline function 'kotlin.takeIf' call
                              var this_1 = me + ' lit nothing this time. Take the turn again?';
                              var tmp_3;
                              if (game.nr()) {
                                tmp_3 = this_1;
                              } else {
                                tmp_3 = null;
                              }
                              var tmp0_elvis_lhs = tmp_3;
                              tmp_2 = tmp0_elvis_lhs == null ? me + ' will do that again beside you.' : tmp0_elvis_lhs;
                            } else {
                              if (game.cj()) {
                                tmp_2 = 'Redo this last turn, or watch all five at once.';
                              } else {
                                if (next == null) {
                                  tmp_2 = 'Everybody watch.';
                                } else {
                                  tmp_2 = me + ' will do all of that again beside you.';
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    say($this, 'call-news', tmp_2);
    say($this, 'call-pass', game.ej() ? '' : next == null ? game.cj() && game.ki_1.rr_1 ? '' + lit + ' of 9 are lit.' : '' : game.ki_1.rr_1 ? 'A later runner can still save ' + me + '. Next: ' + next.pf_1 : game.ci_1 === 0 ? 'Playing with friends? Swap now.' : '');
  }
  say($this, 'skip', $this.us_1.hg_1.bk_1.equals(Kind_PAD_getInstance()) ? 'Start: skip' : 'Skip');
  find_0($this, 'go').hidden = !(on && game.cj());
  var mayRedo = game.nr() && !game.bi_1.equals(Phase_PLAY_getInstance());
  find_0($this, 'redo').hidden = !mayRedo;
  if (mayRedo) {
    var again = get_entries().j(on ? game.ci_1 : game.ci_1 - 1 | 0).pf_1;
    var pad = $this.us_1.hg_1.bk_1.equals(Kind_PAD_getInstance());
    say($this, 'redo-text', pad ? 'Hold a button to redo ' + again + '\u2019s turn once' : 'Redo ' + again + '\u2019s turn once');
    find_0($this, 'redo-key').hidden = !$this.us_1.hg_1.bk_1.equals(Kind_KEYS_getInstance());
    find_0($this, 'redo').style.setProperty('--held', '' + numberToInt(game.mr() * 100) + '%');
  }
}
function card($this, game) {
  var r = get_entries().j(game.ci_1);
  var tmp = to(game.ci_1, game.ej());
  changed_0($this, 'card', tmp, Screen$card$lambda($this, game, r));
  var left = game.xk().wp_1.j(game.ci_1).lp_1;
  var tmp_0;
  switch ($this.us_1.hg_1.bk_1.w1_1) {
    case 0:
      tmp_0 = 'Space';
      break;
    case 1:
      tmp_0 = 'Button';
      break;
    case 2:
      tmp_0 = '';
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  var button = tmp_0;
  say($this, 'uses-key', button);
  say($this, 'uses-left', '\xD7 ' + left);
  find_0($this, 'uses').classList.toggle('spent', left === 0);
  say($this, 'act-what', get_DEEDS().j(game.ci_1));
  say($this, 'act-left', '\xD7 ' + left);
  find_0($this, 'act').classList.toggle('can', $this.zs_1.xt_1);
  find_0($this, 'act').classList.toggle('on', $this.zs_1.wt_1);
  find_0($this, 'done').hidden = !game.aj();
  if (game.aj()) {
    say($this, 'done-text', r.equals(last_0(get_entries())) ? 'Done? See all five' : 'Done? Next runner');
    var tmp_1;
    switch ($this.us_1.hg_1.bk_1.w1_1) {
      case 0:
        tmp_1 = 'N';
        break;
      case 1:
        tmp_1 = 'Start';
        break;
      case 2:
        tmp_1 = '';
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    say($this, 'done-key', tmp_1);
  }
  find_0($this, 'hint').classList.toggle('nudge', game.oi_1 > 0);
  var tmp_2;
  if (!game.bi_1.equals(Phase_READY_getInstance())) {
    tmp_2 = game.ds() && !game.aj() ? 'Stand still, and time slows down' : '';
  } else if (game.ci_1 === 0 && !game.ai_1) {
    tmp_2 = 'Full speed now. Move to start';
  } else if (game.ci_1 > 0 || !game.ej()) {
    tmp_2 = 'Move to start the clock';
  } else {
    var tmp_3;
    switch ($this.us_1.hg_1.bk_1.w1_1) {
      case 0:
        tmp_3 = 'Run with the arrow keys';
        break;
      case 1:
        tmp_3 = 'Run with the stick';
        break;
      case 2:
        tmp_3 = 'Drag your left thumb to run';
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    tmp_2 = tmp_3;
  }
  say($this, 'hint', tmp_2);
}
function title_0($this) {
  // Inline function 'kotlin.collections.count' call
  var count = 0;
  var indexedObject = $this.us_1.xk().xp_1;
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var element = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (element >= 0) {
      count = count + 1 | 0;
    }
  }
  var lit = count;
  say($this, 'loop', $this.us_1.sg_1 ? 'That code is damaged. Scan it again.' : ($this.us_1.yg_1 === 1 ? '1 runner, ' : '' + $this.us_1.yg_1 + ' runners, ') + (lit === 1 ? '1 lantern' : '' + lit + ' lanterns'));
  say($this, 'rooftop', rooftop_0($this, $this.us_1.rg_1));
  find_0($this, 'rooftops').hidden = !($this.us_1.kg_1.bl() == null);
  say($this, 'event', heading($this));
  var best = take($this.us_1.jg_1.zk($this.us_1.rg_1), 5);
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(best, 10));
  var _iterator__ex2g4s = best.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$4 = item.oh_1;
    destination.f(tmp$ret$4);
  }
  var tmp = destination;
  changed_0($this, 'board', tmp, Screen$title$lambda($this, best));
  tally($this, 1);
  find_0($this, 'board-box').hidden = ($this.us_1.jg_1.k() === 0 && !$this.us_1.kg_1.wl());
  var last_0 = $this.us_1.mg_1;
  find_0($this, 'last').hidden = last_0 == null;
  if (!(last_0 == null)) {
    changed_0($this, 'last', last_0.oh_1, Screen$title$lambda_0($this, last_0));
  }
}
function heading($this) {
  // Inline function 'kotlin.text.ifEmpty' call
  var this_0 = $this.us_1.kg_1.dn();
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(this_0) === 0) {
    tmp = 'Best crews';
  } else {
    tmp = this_0;
  }
  return tmp;
}
function row($this, on, crew, lights, left) {
  // Inline function 'kotlin.also' call
  var this_0 = add_0($this, on, 'li');
  add_0($this, this_0, 'b').textContent = crew;
  add_0($this, this_0, 'span').textContent = '' + lights + ' of 9';
  add_0($this, this_0, 'small').textContent = lights === 9 ? seconds(left) + '\xA0s left' : '';
  return this_0;
}
function live($this, game) {
  say($this, 'live-event', heading($this));
  tally($this, 3);
  // Inline function 'kotlin.takeIf' call
  var this_0 = game.ji_1;
  var tmp;
  if (!game.bi_1.equals(Phase_SHOW_getInstance())) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  var sure = tmp;
  var tmp_0;
  if (game.ej()) {
    tmp_0 = -1;
  } else {
    var tmp0 = get_indices_0(game.xk().xp_1);
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp_1;
      if (isInterface(tmp0, Collection)) {
        tmp_1 = tmp0.l();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$2 = 0;
        break $l$block;
      }
      var count = 0;
      var inductionVariable = tmp0.v_1;
      var last = tmp0.w_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          var tmp_2;
          if (game.xk().xp_1[it] >= 0) {
            tmp_2 = true;
          } else {
            var tmp1_safe_receiver = sure == null ? null : sure.xp_1;
            var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver[it];
            tmp_2 = (tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs) >= 0;
          }
          if (tmp_2) {
            count = count + 1 | 0;
            checkCountOverflow(count);
          }
        }
         while (!(element === last));
      tmp$ret$2 = count;
    }
    tmp_0 = tmp$ret$2;
  }
  var lit = tmp_0;
  // Inline function 'kotlin.collections.filter' call
  var tmp0_0 = $this.us_1.jg_1.zk($this.us_1.rg_1);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0_0.g();
  while (_iterator__ex2g4s.h()) {
    var element_0 = _iterator__ex2g4s.i();
    if (!(element_0 === $this.us_1.mg_1) || !game.bi_1.equals(Phase_SHOW_getInstance())) {
      destination.f(element_0);
    }
  }
  var best = take(destination, 3);
  var tmp_3;
  if (lit === 9) {
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = get_indices_0(game.xk().xp_1).g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var i = iterator.i();
    // Inline function 'kotlin.takeIf' call
    var this_1 = game.xk().xp_1[i];
    var tmp_4;
    if (this_1 >= 0) {
      tmp_4 = this_1;
    } else {
      tmp_4 = null;
    }
    var tmp0_elvis_lhs = tmp_4;
    var maxValue = tmp0_elvis_lhs == null ? ensureNotNull(sure).xp_1[i] : tmp0_elvis_lhs;
    while (iterator.h()) {
      var i_0 = iterator.i();
      // Inline function 'kotlin.takeIf' call
      var this_2 = game.xk().xp_1[i_0];
      var tmp_5;
      if (this_2 >= 0) {
        tmp_5 = this_2;
      } else {
        tmp_5 = null;
      }
      var tmp0_elvis_lhs_0 = tmp_5;
      var v = tmp0_elvis_lhs_0 == null ? ensureNotNull(sure).xp_1[i_0] : tmp0_elvis_lhs_0;
      if (compareTo(maxValue, v) < 0) {
        maxValue = v;
      }
    }
    tmp_3 = 539 - maxValue | 0;
  } else {
    tmp_3 = 0;
  }
  var left = tmp_3;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(best, 10));
  var _iterator__ex2g4s_0 = best.g();
  while (_iterator__ex2g4s_0.h()) {
    var item = _iterator__ex2g4s_0.i();
    var tmp$ret$16 = item.oh_1;
    destination_0.f(tmp$ret$16);
  }
  var tmp_6 = new Triple(destination_0, lit, left);
  changed_0($this, 'live', tmp_6, Screen$live$lambda($this, best, lit, left));
}
function rooftop_0($this, map) {
  return '' + (map + 1 | 0) + '. ' + get_MAPS().j(map).ab_1;
}
function tally($this, box) {
  var on = $this.us_1.kg_1.wl();
  find_0($this, 'tally-' + box).hidden = !on;
  if (!on)
    return Unit_instance;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(2);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 2)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$4 = $this.us_1.jg_1.sm($this.us_1.kg_1.fn().j(index));
      list.f(tmp$ret$4);
    }
     while (inductionVariable < 2);
  var sums = list;
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 1)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      say($this, 'tally-' + box + '-' + i, '' + sums.j(i) + ' ' + $this.us_1.kg_1.fn().j(i));
    }
     while (inductionVariable_0 <= 1);
  var tmp = find_0($this, 'tally-' + box).style;
  var tmp_0 = 20;
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var _iterator__ex2g4s = $this.us_1.kg_1.fn().g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp_1 = sum_0;
    sum_0 = tmp_1 + element.length | 0;
  }
  // Inline function 'kotlin.math.min' call
  var b = tmp_0 / sum_0;
  var tmp$ret$7 = Math.min(1.0, b);
  tmp.setProperty('--fit', '' + tmp$ret$7);
  find_0($this, 'tally-' + box).style.setProperty('--share', '' + (sum(sums) === 0 ? 50 : imul_0(sums.j(0), 100) / sum(sums) | 0) + '%');
}
function sides($this) {
  var inductionVariable = 1;
  if (inductionVariable <= 2)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      say($this, 'side-' + i, $this.us_1.kg_1.fn().j(i - 1 | 0));
      find_0($this, 'side-' + i).classList.toggle('on', $this.us_1.eh_1 === i);
    }
     while (inductionVariable <= 2);
}
function banner($this) {
  var run = $this.us_1.ug_1;
  say($this, 'banner-crew', $this.us_1.sl() ? 'A perfect run' : run.jm());
  say($this, 'banner-score', '' + run.lj() + ' of 9');
  say($this, 'banner-dare', $this.us_1.sl() ? 'Every rooftop can be done.' : !($this.us_1.pg_1 == null) ? 'Can your crew beat it?' : 'Best run here.');
  say($this, 'beat', $this.us_1.sl() ? 'Play' : 'Beat it');
  find_0($this, 'have').hidden = $this.us_1.pg_1 == null || !($this.us_1.ug_1 === $this.us_1.pg_1);
}
function end_0($this, time) {
  var tmp0_elvis_lhs = $this.us_1.ql();
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var e = tmp;
  tally($this, 2);
  // Inline function 'kotlin.takeIf' call
  var this_0 = mapOf([to(Kind_KEYS_getInstance(), 'Space'), to(Kind_PAD_getInstance(), 'Press')]).s1($this.us_1.hg_1.bk_1);
  var tmp_0;
  if ($this.us_1.ul() >= 1 && $this.us_1.dh_1.equals(Place_END_getInstance())) {
    tmp_0 = this_0;
  } else {
    tmp_0 = null;
  }
  var key = tmp_0;
  var _iterator__ex2g4s = listOf_0(['next', 'again', 'others', 'perfect', 'rename']).g();
  while (_iterator__ex2g4s.h()) {
    var id = _iterator__ex2g4s.i();
    var tmp_1 = find_0($this, id).dataset;
    // Inline function 'kotlin.takeIf' call
    var tmp_2;
    if (id === $this.et_1) {
      tmp_2 = key;
    } else {
      tmp_2 = null;
    }
    // Inline function 'kotlin.text.orEmpty' call
    var tmp0_elvis_lhs_0 = tmp_2;
    var tmp$ret$4 = tmp0_elvis_lhs_0 == null ? '' : tmp0_elvis_lhs_0;
    set_0(tmp_1, 'key', tmp$ret$4);
  }
  changed_0($this, 'end', e.oh_1, Screen$end$lambda($this, e));
  var tmp1_safe_receiver = $this.it_1;
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    if (tmp1_safe_receiver.zo(time)) {
      hang($this, tmp1_safe_receiver.eo_1 < 1 ? tmp1_safe_receiver.vn_1 : ensureNotNull($this.ft_1));
    }
  }
  var tmp_3 = find_0($this, 'film').style;
  var tmp2_safe_receiver = $this.it_1;
  var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.eo_1;
  tmp_3.setProperty('--held', '' + coerceAtMost(numberToInt((tmp3_elvis_lhs == null ? 0.0 : tmp3_elvis_lhs) * 100), 100) + '%');
  var tmp_4 = find_0($this, 'film');
  (tmp_4 instanceof HTMLButtonElement ? tmp_4 : THROW_CCE()).disabled = ($this.jt_1 == null && !($this.it_1 == null));
}
function makeClip($this, e) {
  if (!($this.it_1 == null))
    return Unit_instance;
  $this.us_1.ig_1.zj();
  say($this, 'film-text', 'Making a clip');
  $this.us_1.ig_1.ju(Screen$makeClip$lambda($this, e));
}
function hang($this, what) {
  var tmp = find_0($this, 'photo');
  // Inline function 'kotlin.run' call
  var $this$run = tmp instanceof HTMLCanvasElement ? tmp : THROW_CCE();
  if (!($this$run.width === what.width)) {
    $this$run.width = what.width;
    $this$run.height = what.height;
  }
  pen($this$run).drawImage(what, 0.0, 0.0);
  return Unit_instance;
}
function keepFilm($this) {
  var tmp0_elvis_lhs = $this.us_1.ql();
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var e = tmp;
  var tmp1_elvis_lhs = $this.jt_1;
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var what = tmp_0;
  var name = 'nine-seconds-' + e.lj() + '-of-9.' + (what.type === 'video/mp4' ? 'mp4' : 'webm');
  if (toPhone($this, what, name)) {
    say($this, 'film-text', 'Saved');
  }
}
function toPhone($this, what, name) {
  if ($this.us_1.hg_1.bk_1.equals(Kind_TOUCH_getInstance()) && send($this, what, name))
    return false;
  download($this, what, name);
  return true;
}
function keep($this) {
  var tmp0_elvis_lhs = $this.us_1.ql();
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var e = tmp;
  var tmp1_elvis_lhs = $this.gt_1;
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  if (toPhone($this, tmp_0, 'nine-seconds-' + e.lj() + '-of-9.png')) {
    say($this, 'keep', 'Saved');
  }
}
function link($this, e) {
  var tmp0_safe_receiver = $this.us_1.rl(e);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = '?' + replace(tmp0_safe_receiver.jf(), '%20', '+');
  }
  var cause = tmp;
  var tmp_0 = substringBefore(substringBefore(window.location.href, _Char___init__impl__6a9atx(35)), _Char___init__impl__6a9atx(63));
  // Inline function 'kotlin.text.orEmpty' call
  return tmp_0 + (cause == null ? '' : cause) + '#' + e.oh_1;
}
function code($this, e, on, dot) {
  dot = dot === VOID ? 6 : dot;
  var tmp0_safe_receiver = Companion_getInstance_13().we(link($this, e));
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if (tmp0_safe_receiver.qe_1 <= 12) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp1_elvis_lhs = tmp;
  var qr = tmp1_elvis_lhs == null ? Companion_getInstance_13().ve(link($this, e), Level_LOW_getInstance()) : tmp1_elvis_lhs;
  on.hidden = qr == null;
  if (qr == null)
    return 0;
  on.width = imul_0(qr.se_1 + 8 | 0, dot);
  on.height = on.width;
  // Inline function 'kotlin.run' call
  var $this$run = pen(on);
  $this$run.fillStyle = '#fff';
  $this$run.fillRect(0.0, 0.0, on.width, on.height);
  $this$run.fillStyle = '#1b2140';
  var inductionVariable = 0;
  var last = qr.se_1;
  if (inductionVariable < last)
    do {
      var y = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last_0 = qr.se_1;
      if (inductionVariable_0 < last_0)
        do {
          var x = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (qr.xe(x, y)) {
            $this$run.fillRect((x + 4.0) * dot, (y + 4.0) * dot, dot, dot);
          }
        }
         while (inductionVariable_0 < last_0);
    }
     while (inductionVariable < last);
  return qr.se_1;
}
function share($this) {
  var tmp0_elvis_lhs = $this.us_1.ql();
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var e = tmp;
  var said = e.jm() + ' lit ' + e.lj() + ' of 9 lanterns in nine seconds. Can your crew beat it?';
  // Inline function 'kotlin.js.asDynamic' call
  var nav = window.navigator;
  try {
    if (nav.share != undefined) {
      var what = {};
      what.text = said;
      what.url = link($this, e);
      var tmp1_safe_receiver = $this.gt_1;
      var tmp_0;
      if (tmp1_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_0 = attached($this, tmp1_safe_receiver, 'nine-seconds.png');
      }
      var some = tmp_0;
      if (some != null)
        what.files = some.files;
      nav.share(what).catch(Screen$share$lambda);
    } else {
      var tmp_1 = Screen$share$lambda_0($this);
      nav.clipboard.writeText(said + ' ' + link($this, e)).then(tmp_1, Screen$share$lambda_1($this, said, e));
    }
  } catch ($p) {
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      copy($this, said + ' ' + link($this, e));
    } else {
      throw $p;
    }
  }
}
function attached($this, what, name) {
  // Inline function 'kotlin.js.asDynamic' call
  var nav = window.navigator;
  var some = {};
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  some.files = [((b, n) => new File([b], n, {type: b.type}))(what, name)];
  var tmp;
  var tmp_0;
  if (nav.canShare != undefined) {
    var tmp_1 = nav.canShare(some);
    tmp_0 = (!(tmp_1 == null) ? typeof tmp_1 === 'boolean' : false) ? tmp_1 : THROW_CCE();
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = some;
  } else {
    tmp = null;
  }
  return tmp;
}
function send($this, what, name) {
  var tmp0_elvis_lhs = attached($this, what, name);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return false;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var some = tmp;
  // Inline function 'kotlin.js.asDynamic' call
  window.navigator.share(some).catch(Screen$send$lambda);
  return true;
}
function copy($this, text) {
  // Inline function 'kotlin.js.asDynamic' call
  var box = ensureNotNull(document.body).appendChild(document.createElement('textarea'));
  box.value = text;
  box.select();
  // Inline function 'kotlin.js.asDynamic' call
  var tmp = document.execCommand('copy');
  var done = (!(tmp == null) ? typeof tmp === 'boolean' : false) ? tmp : THROW_CCE();
  box.remove();
  say($this, 'share', done ? 'Link copied' : 'Couldn\u2019t copy the link');
}
function save_0($this) {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp = [$this.us_1.jg_1.tm()];
  // Inline function 'org.w3c.files.BlobPropertyBag' call
  var type = 'text/csv';
  var o = {};
  o['type'] = type;
  return download($this, new Blob(tmp, o), 'nine-seconds.csv');
}
function download($this, what, name) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = document.createElement('a');
  a.href = URL.createObjectURL(what);
  a.download = name;
  a.click();
}
function bust($this, on, who) {
  // Inline function 'kotlin.run' call
  var $this$run = pen(on);
  $this$run.clearRect(0.0, 0.0, on.width, on.height);
  var tmp2 = on.width * 0.5;
  var tmp4 = on.height * 0.93;
  // Inline function 'nine.web.at' call
  var scale = on.width * 0.88;
  $this$run.save();
  $this$run.translate(tmp2, tmp4);
  if (!(scale === 1.0)) {
    $this$run.scale(scale, scale);
  }
  runner($this$run, who, 128, 0.0, false);
  $this$run.restore();
  return Unit_instance;
}
function say($this, id, text) {
  var e = find_0($this, id);
  if (!($this.ws_1.s1(e) === text)) {
    // Inline function 'kotlin.collections.set' call
    $this.ws_1.o3(e, text);
    e.textContent = text;
  }
}
function changed_0($this, what, key, make) {
  var tmp;
  // Inline function 'kotlin.collections.contains' call
  // Inline function 'kotlin.collections.containsKey' call
  var this_0 = $this.xs_1;
  if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).q1(what)) {
    tmp = equals($this.xs_1.s1(what), key);
  } else {
    tmp = false;
  }
  if (tmp)
    return Unit_instance;
  // Inline function 'kotlin.collections.set' call
  $this.xs_1.o3(what, key);
  make();
}
function click($this, id, then) {
  var tmp = find_0($this, id);
  tmp.onclick = Screen$click$lambda(then);
}
function add_0($this, to, tag) {
  var tmp = to.appendChild(document.createElement(tag));
  return tmp instanceof HTMLElement ? tmp : THROW_CCE();
}
function find_0($this, id) {
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = $this.vs_1;
  var value = this_0.s1(id);
  var tmp;
  if (value == null) {
    var tmp_0 = document.getElementById(id);
    var answer = tmp_0 instanceof HTMLElement ? tmp_0 : THROW_CCE();
    this_0.o3(id, answer);
    tmp = answer;
  } else {
    tmp = value;
  }
  return tmp;
}
function sam$kotlin_Comparator$0_1(function_0) {
  this.ku_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).l7 = function (a, b) {
  return this.ku_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.l7(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).f2 = function () {
  return this.ku_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.f2(), other.f2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
  return hashCode_0(this.f2());
};
function Screen$find$ref(p0) {
  return constructCallableReference(function (p0_0) {
    var tmp0 = p0;
    return find_0(tmp0, p0_0);
  }, 1, 0, 2, 'find', [p0]);
}
function Screen$staff$lambda(this$0) {
  return function () {
    save_0(this$0);
    return Unit_instance;
  };
}
function Screen$lambda(this$0) {
  return function () {
    this$0.us_1.fj();
    return Unit_instance;
  };
}
function Screen$lambda_0(this$0) {
  return function () {
    this$0.us_1.fj();
    return Unit_instance;
  };
}
function Screen$lambda_1(this$0) {
  return function () {
    this$0.us_1.gj();
    return Unit_instance;
  };
}
function Screen$lambda_2(this$0) {
  return function () {
    this$0.us_1.am();
    return Unit_instance;
  };
}
function Screen$lambda_3(this$0) {
  return function () {
    leave(this$0);
    return Unit_instance;
  };
}
function Screen$lambda_4(this$0) {
  return function () {
    leave(this$0);
    return Unit_instance;
  };
}
function Screen$lambda_5(this$0) {
  return function (turn) {
    choose(this$0, turn);
    return Unit_instance;
  };
}
function Screen$lambda_6(this$0) {
  return function () {
    find_0(this$0, this$0.et_1).click();
    return Unit_instance;
  };
}
function Screen$lambda_7(this$0) {
  return function () {
    this$0.us_1.fj();
    return Unit_instance;
  };
}
function Screen$lambda_8(this$0) {
  return function () {
    this$0.us_1.pk();
    return Unit_instance;
  };
}
function Screen$lambda_9(this$0) {
  return function (it) {
    this$0.us_1.fj();
    return Unit_instance;
  };
}
function Screen$lambda$lambda(this$0) {
  return function () {
    this$0.dt_1.uu();
    return Unit_instance;
  };
}
function Screen$lambda_10($held, this$0) {
  return function (it) {
    var tmp = window;
    $held._v = tmp.setTimeout(Screen$lambda$lambda(this$0), 1200);
    return Unit_instance;
  };
}
function Screen$lambda_11($held) {
  return function (it) {
    window.clearTimeout($held._v);
    return Unit_instance;
  };
}
function Screen$lambda_12(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.us_1.lg_1;
    if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ej()) === true) {
      this$0.us_1.dj();
    } else {
      var tmp1_safe_receiver = this$0.us_1.lg_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        tmp1_safe_receiver.yi();
      }
    }
    return Unit_instance;
  };
}
function Screen$lambda_13(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.us_1.lg_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.bj();
    }
    return Unit_instance;
  };
}
function Screen$lambda_14(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.us_1.lg_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.gs();
    }
    return Unit_instance;
  };
}
function Screen$lambda_15(this$0) {
  return function () {
    var tmp0_safe_receiver = this$0.us_1.lg_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.zi();
    }
    return Unit_instance;
  };
}
function Screen$lambda_16(this$0) {
  return function () {
    this$0.us_1.cm();
    return Unit_instance;
  };
}
function Screen$lambda_17(this$0) {
  return function () {
    this$0.us_1.bm();
    return Unit_instance;
  };
}
function Screen$lambda_18(this$0) {
  return function () {
    this$0.us_1.vl(this$0.us_1.rg_1 - 1 | 0);
    return Unit_instance;
  };
}
function Screen$lambda_19(this$0) {
  return function () {
    this$0.us_1.vl(this$0.us_1.rg_1 + 1 | 0);
    return Unit_instance;
  };
}
function Screen$lambda_20(this$0) {
  return function () {
    share(this$0);
    return Unit_instance;
  };
}
function Screen$lambda_21(this$0) {
  return function () {
    keep(this$0);
    return Unit_instance;
  };
}
function Screen$lambda_22(this$0) {
  return function () {
    var tmp;
    if (this$0.jt_1 == null) {
      makeClip(this$0, ensureNotNull(this$0.us_1.ql()));
      tmp = Unit_instance;
    } else {
      keepFilm(this$0);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function Screen$lambda_23($waking, this$0) {
  return function (it) {
    $waking._v = find_0(this$0, 'mute').classList.contains('asleep');
    return Unit_instance;
  };
}
function Screen$lambda_24($waking, this$0) {
  return function () {
    var tmp;
    if (!$waking._v) {
      this$0.us_1.ig_1.vu(!this$0.us_1.ig_1.tj_1);
      tmp = Unit_instance;
    }
    $waking._v = false;
    return Unit_instance;
  };
}
function Screen$lambda_25(this$0, $i) {
  return function () {
    this$0.us_1.eh_1 = $i;
    this$0.us_1.fj();
    return Unit_instance;
  };
}
function Screen$lambda_26(this$0) {
  return function (e) {
    if (!(e instanceof KeyboardEvent))
      THROW_CCE();
    var tmp;
    var tmp_0;
    var tmp_1 = e.target;
    if (tmp_1 instanceof HTMLInputElement) {
      tmp_0 = !(e.code === 'Escape');
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      return Unit_instance;
    }
    var tmp_2;
    switch (e.code) {
      case 'Escape':
        var tmp_3;
        if (this$0.us_1.fh_1) {
          this$0.dt_1.wu();
          tmp_3 = Unit_instance;
        } else {
          leave(this$0);
          tmp_3 = Unit_instance;
        }

        tmp_2 = tmp_3;
        break;
      case 'KeyR':
        var tmp1_safe_receiver = this$0.us_1.lg_1;
        if (tmp1_safe_receiver == null)
          null;
        else {
          tmp1_safe_receiver.gs();
        }

        tmp_2 = Unit_instance;
        break;
      case 'KeyN':
        var tmp2_safe_receiver = this$0.us_1.lg_1;
        if (tmp2_safe_receiver == null)
          null;
        else {
          tmp2_safe_receiver.zi();
        }

        tmp_2 = Unit_instance;
        break;
      case 'KeyM':
        this$0.us_1.ig_1.vu(!this$0.us_1.ig_1.tj_1);
        tmp_2 = Unit_instance;
        break;
      case 'F2':
        var tmp_4;
        if (this$0.us_1.fh_1) {
          this$0.dt_1.wu();
          tmp_4 = Unit_instance;
        } else {
          this$0.dt_1.uu();
          tmp_4 = Unit_instance;
        }

        tmp_2 = tmp_4;
        break;
    }
    return Unit_instance;
  };
}
function Screen$leave$lambda($b) {
  return function () {
    $b.classList.remove('sure');
    return Unit_instance;
  };
}
function Screen$status$lambda($f) {
  return function (a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = $f.xp_1[a];
    var tmp$ret$2 = $f.xp_1[b];
    return compareValues(tmp, tmp$ret$2);
  };
}
function Screen$card$lambda(this$0, $game, $r) {
  return function () {
    this$0.ys_1.style.setProperty('--me', get_TINTS().j($game.ci_1));
    say(this$0, 'who', $r.pf_1);
    say(this$0, 'power', $game.ej() && $game.ci_1 === 0 ? 'Two matches, two lanterns.' : getValue(get_POWERS(), $r));
    var tmp = find_0(this$0, 'portrait');
    bust(this$0, tmp instanceof HTMLCanvasElement ? tmp : THROW_CCE(), $game.ci_1);
    return Unit_instance;
  };
}
function Screen$title$lambda(this$0, $best) {
  return function () {
    find_0(this$0, 'board').innerHTML = $best.l() ? '<li>No runs here yet.<\/li>' : '';
    var _iterator__ex2g4s = $best.g();
    while (_iterator__ex2g4s.h()) {
      var e = _iterator__ex2g4s.i();
      row(this$0, find_0(this$0, 'board'), e.jm(), e.lj(), e.im());
    }
    return Unit_instance;
  };
}
function Screen$title$lambda_0(this$0, $last) {
  return function () {
    say(this$0, 'last-crew', $last.jm());
    var tmp = find_0(this$0, 'last').classList;
    var tmp_0 = find_0(this$0, 'last-code');
    tmp.toggle('dense', code(this$0, $last, tmp_0 instanceof HTMLCanvasElement ? tmp_0 : THROW_CCE()) > 80);
    return Unit_instance;
  };
}
function Screen$live$lambda(this$0, $best, $lit, $left) {
  return function () {
    find_0(this$0, 'live-board').innerHTML = '';
    var tmp0 = $best;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.lj() > $lit || ($lit === 9 && element.lj() === $lit && element.im() > $left)) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    var place = tmp$ret$0;
    // Inline function 'kotlin.collections.map' call
    var this_0 = $best;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.g();
    while (_iterator__ex2g4s_0.h()) {
      var item = _iterator__ex2g4s_0.i();
      var tmp$ret$4 = new Triple(item.jm(), item.lj(), item.im());
      destination.f(tmp$ret$4);
    }
    var rows = toMutableList(destination);
    var tmp_0;
    if ($lit >= 0) {
      rows.f3(place, new Triple(this$0.us_1.tl(), $lit, $left));
      tmp_0 = Unit_instance;
    }
    var iterator = rows.g();
    var index = 0;
    while (iterator.h()) {
      var i = index;
      index = index + 1 | 0;
      var r = iterator.i();
      row(this$0, find_0(this$0, 'live-board'), r.ka_1, r.la_1, r.ma_1).classList.toggle('us', $lit >= 0 && i === place);
    }
    return Unit_instance;
  };
}
function Screen$end$lambda$lambda(this$0) {
  return function (it) {
    this$0.gt_1 = it;
    return Unit_instance;
  };
}
function Screen$end$lambda(this$0, $e) {
  return function () {
    say(this$0, 'score', '' + $e.lj() + ' of 9');
    var tmp0_subject = $e.lj();
    say(this$0, 'verdict', tmp0_subject === 9 ? $e.qh_1.ff_1 === get_lastIndex_4(get_MAPS()) ? 'The last roof is yours!' : 'All nine!' : (7 <= tmp0_subject ? tmp0_subject <= 8 : false) ? 'So close!' : (5 <= tmp0_subject ? tmp0_subject <= 6 : false) ? 'Good crew!' : tmp0_subject === 0 ? 'The owls win!' : 'One more go?');
    say(this$0, 'crew', $e.jm());
    var tmp0 = this$0.us_1.jg_1.zk($e.qh_1.ff_1);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        if (item.oh_1 === $e.oh_1) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    var rank = tmp$ret$0 + 1 | 0;
    // Inline function 'kotlin.collections.filter' call
    var tmp0_0 = this$0.us_1.xk().wp_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0_0.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      if (element.jp_1 >= 0) {
        destination.f(element);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
    var _iterator__ex2g4s_1 = destination.g();
    while (_iterator__ex2g4s_1.h()) {
      var item_0 = _iterator__ex2g4s_1.i();
      var tmp$ret$7 = get_entries().j(item_0.cp_1).pf_1;
      destination_0.f(tmp$ret$7);
    }
    var caught = destination_0;
    var goal = this$0.us_1.ch_1;
    var tmp = goal == null ? null : !$e.nm(goal) && !goal.nm($e) ? 'As good as the best so far.' : goal.jm() === $e.jm() ? $e.nm(goal) ? 'Better than your last run!' : 'Your last run was better.' : $e.nm(goal) ? $e.lj() === goal.lj() ? 'You were faster than ' + goal.jm() + '!' : 'You beat ' + goal.jm() + '!' : goal.jm() + ' still lead with ' + goal.lj() + (goal.lj() === $e.lj() ? ', only faster.' : '.');
    var tmp_0;
    switch (rank) {
      case 0:
        tmp_0 = null;
        break;
      case 1:
        // Inline function 'kotlin.takeIf' call

        var this_0 = 'Best run on ' + get_MAPS().j($e.qh_1.ff_1).ab_1 + ' today.';
        var tmp_1;
        if (goal == null || !goal.nm($e)) {
          tmp_1 = this_0;
        } else {
          tmp_1 = null;
        }

        tmp_0 = tmp_1;
        break;
      default:
        tmp_0 = 'Number ' + rank + ' on ' + get_MAPS().j($e.qh_1.ff_1).ab_1 + ' today.';
        break;
    }
    say(this$0, 'detail', joinToString_0(listOfNotNull_0([tmp, tmp_0, $e.lj() === 9 ? seconds($e.im()) + '\xA0s left on the clock.' : null, caught.l() || !(goal == null) ? null : 'Caught: ' + names_0(caught) + '.']), ' '));
    find_0(this$0, 'perfect').hidden = $e.lj() === 9;
    find_0(this$0, 'next').hidden = !this$0.us_1.xl();
    this$0.et_1 = this$0.us_1.hj() ? 'next' : 'again';
    say(this$0, 'next', !this$0.us_1.hj() ? 'Next rooftop' : ($e.qh_1.ff_1 === get_lastIndex_4(get_MAPS()) ? 'Back to ' : 'Next: ') + get_MAPS().j(($e.qh_1.ff_1 + 1 | 0) % get_MAPS().k() | 0).ab_1);
    find_0(this$0, 'next').className = this$0.us_1.hj() ? 'big' : 'plain';
    find_0(this$0, 'again').className = this$0.us_1.hj() ? 'plain' : 'big';
    find_0(this$0, 'end').scrollTop = 0.0;
    say(this$0, 'share', 'Share');
    say(this$0, 'keep', 'Save picture');
    var tmp1_safe_receiver = this$0.us_1.rl($e);
    var cause = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.toString();
    say(this$0, 'dare-crew', joinToString_0(listOfNotNull_0([$e.jm(), cause]), ' '));
    say(this$0, 'dare-score', '' + $e.lj() + ' of 9');
    var tmp_2 = find_0(this$0, 'take').classList;
    var tmp_3 = find_0(this$0, 'code');
    tmp_2.toggle('dense', code(this$0, $e, tmp_3 instanceof HTMLCanvasElement ? tmp_3 : THROW_CCE()) > 80);
    // Inline function 'kotlin.also' call
    var this_1 = canvas(1, 1);
    code(this$0, $e, this_1, 1);
    // Inline function 'kotlin.takeIf' call
    var tmp_4;
    if (this_1.width > 1) {
      tmp_4 = this_1;
    } else {
      tmp_4 = null;
    }
    var small = tmp_4;
    var tmp_5 = this$0;
    // Inline function 'kotlin.let' call
    var p = new Poster($e, cause, this$0.zs_1, small);
    // Inline function 'kotlin.also' call
    var this_2 = canvas(p.ro_1, p.so_1);
    p.vo(pen(this_2));
    tmp_5.ft_1 = this_2;
    hang(this$0, ensureNotNull(this$0.ft_1));
    var tmp_6 = ensureNotNull(this$0.ft_1);
    tmp_6.toBlob(Screen$end$lambda$lambda(this$0), 'image/png');
    this$0.ht_1 = small;
    this$0.jt_1 = null;
    var tmp2_safe_receiver = this$0.it_1;
    if (tmp2_safe_receiver == null)
      null;
    else {
      tmp2_safe_receiver.bp();
    }
    this$0.it_1 = null;
    find_0(this$0, 'film').hidden = !Companion_getInstance_21().pn();
    var tmp_7;
    if (this$0.us_1.dh_1.equals(Place_END_getInstance())) {
      makeClip(this$0, $e);
      tmp_7 = Unit_instance;
    } else {
      say(this$0, 'film-text', 'Make a clip');
      tmp_7 = Unit_instance;
    }
    return Unit_instance;
  };
}
function Screen$makeClip$lambda$lambda(this$0) {
  return function (it) {
    this$0.jt_1 = it;
    say(this$0, 'film-text', 'Save clip');
    return Unit_instance;
  };
}
function Screen$makeClip$lambda(this$0, $e) {
  return function () {
    var tmp;
    if (this$0.it_1 == null && this$0.us_1.ql() === $e && (this$0.us_1.dh_1.equals(Place_END_getInstance()) || this$0.us_1.dh_1.equals(Place_KEEP_getInstance()))) {
      var tmp_0 = this$0;
      var tmp_1 = Companion_getInstance_21();
      var tmp0_safe_receiver = this$0.us_1.rl($e);
      var tmp_2 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.toString();
      var tmp_3 = this$0.ht_1;
      tmp_0.it_1 = tmp_1.qn($e, tmp_2, this$0.zs_1, tmp_3, this$0.us_1.ig_1, Screen$makeClip$lambda$lambda(this$0));
      var tmp_4;
      if (this$0.it_1 == null) {
        find_0(this$0, 'film').hidden = true;
        tmp_4 = Unit_instance;
      }
      tmp = tmp_4;
    }
    return Unit_instance;
  };
}
function Screen$share$lambda(_unused_var__etf5q3) {
  return Unit_instance;
}
function Screen$share$lambda_0(this$0) {
  return function (_unused_var__etf5q3) {
    say(this$0, 'share', 'Link copied');
    return Unit_instance;
  };
}
function Screen$share$lambda_1(this$0, $said, $e) {
  return function (_unused_var__etf5q3) {
    copy(this$0, $said + ' ' + link(this$0, $e));
    return Unit_instance;
  };
}
function Screen$send$lambda(_unused_var__etf5q3) {
  return Unit_instance;
}
function Screen$click$lambda($then) {
  return function (it) {
    it.stopPropagation();
    $then();
    var tmp = document.activeElement;
    var tmp0_safe_receiver = tmp instanceof HTMLElement ? tmp : null;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      tmp0_safe_receiver.blur();
      tmp_0 = Unit_instance;
    }
    return tmp_0;
  };
}
function Screen(app) {
  this.us_1 = app;
  this.vs_1 = HashMap_init_$Create$();
  this.ws_1 = HashMap_init_$Create$();
  this.xs_1 = HashMap_init_$Create$();
  this.ys_1 = find_0(this, 'game');
  var tmp = this;
  var tmp_0 = find_0(this, 'stage');
  tmp.zs_1 = new Stage(tmp_0 instanceof HTMLCanvasElement ? tmp_0 : THROW_CCE(), find_0(this, 'room'));
  var tmp_1 = this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(9);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 9)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$4 = add_0(this, find_0(this, 'lights'), 'li');
      list.f(tmp$ret$4);
    }
     while (inductionVariable < 9);
  tmp_1.at_1 = list;
  var tmp_2 = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = get_entries();
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    // Inline function 'kotlin.also' call
    var this_1 = add_0(this, find_0(this, 'team'), 'li');
    this_1.title = item.pf_1;
    this_1.style.setProperty('--by', get_TINTS().j(item.w1_1));
    // Inline function 'kotlin.also' call
    var this_2 = canvas(96, 96);
    bust(this, this_2, item.w1_1);
    this_1.appendChild(this_2);
    destination.f(this_1);
  }
  tmp_2.bt_1 = destination;
  this.ct_1 = find_0(this, 'end');
  var tmp_3 = this;
  var tmp_4 = Screen$find$ref(this);
  tmp_3.dt_1 = new Staff(this.us_1, tmp_4, Screen$staff$lambda(this));
  click(this, 'play', Screen$lambda(this));
  click(this, 'again', Screen$lambda_0(this));
  click(this, 'next', Screen$lambda_1(this));
  click(this, 'others', Screen$lambda_2(this));
  click(this, 'home', Screen$lambda_3(this));
  var tmp_5 = this.us_1;
  tmp_5.hh_1 = Screen$lambda_4(this);
  var tmp_6 = this.us_1;
  tmp_6.ih_1 = Screen$lambda_5(this);
  var tmp_7 = this.us_1;
  tmp_7.jh_1 = Screen$lambda_6(this);
  click(this, 'dare', Screen$lambda_7(this));
  click(this, 'have', Screen$lambda_8(this));
  var tmp_8 = find_0(this, 'watch');
  tmp_8.onclick = Screen$lambda_9(this);
  var held = {_v: 0};
  var tmp_9 = find_0(this, 'logo');
  tmp_9.addEventListener('pointerdown', Screen$lambda_10(held, this));
  var _iterator__ex2g4s_0 = listOf_0(['pointerup', 'pointerleave', 'pointercancel']).g();
  while (_iterator__ex2g4s_0.h()) {
    var end = _iterator__ex2g4s_0.i();
    var tmp_10 = find_0(this, 'logo');
    tmp_10.addEventListener(end, Screen$lambda_11(held));
  }
  click(this, 'skip', Screen$lambda_12(this));
  click(this, 'go', Screen$lambda_13(this));
  click(this, 'redo', Screen$lambda_14(this));
  click(this, 'done', Screen$lambda_15(this));
  click(this, 'rename', Screen$lambda_16(this));
  click(this, 'perfect', Screen$lambda_17(this));
  click(this, 'before', Screen$lambda_18(this));
  click(this, 'after', Screen$lambda_19(this));
  click(this, 'share', Screen$lambda_20(this));
  click(this, 'keep', Screen$lambda_21(this));
  click(this, 'film', Screen$lambda_22(this));
  var waking = {_v: false};
  var tmp_11 = find_0(this, 'mute');
  tmp_11.addEventListener('pointerdown', Screen$lambda_23(waking, this));
  click(this, 'mute', Screen$lambda_24(waking, this));
  var inductionVariable_0 = 1;
  if (inductionVariable_0 <= 2)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var tmp_12 = 'side-' + i;
      click(this, tmp_12, Screen$lambda_25(this, i));
    }
     while (inductionVariable_0 <= 2);
  var tmp_13 = window;
  tmp_13.addEventListener('keydown', Screen$lambda_26(this));
  this.et_1 = 'again';
  this.ft_1 = null;
  this.gt_1 = null;
  this.ht_1 = null;
  this.it_1 = null;
  this.jt_1 = null;
}
protoOf(Screen).kt = function (time) {
  var game = this.us_1.lg_1;
  var tmp = this.ys_1.dataset;
  var tmp_0;
  if (this.us_1.dh_1.equals(Place_GAME_getInstance())) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0 = ensureNotNull(game).bi_1.v1_1.toLowerCase();
  } else if (this.us_1.dh_1.equals(Place_KEEP_getInstance())) {
    tmp_0 = 'end';
  } else {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0 = this.us_1.dh_1.v1_1.toLowerCase();
  }
  set_0(tmp, 'phase', tmp_0);
  this.ys_1.classList.toggle('kept', this.us_1.dh_1.equals(Place_KEEP_getInstance()));
  var tmp_1 = this.ys_1.dataset;
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$4 = this.us_1.hg_1.bk_1.v1_1.toLowerCase();
  set_0(tmp_1, 'with', tmp$ret$4);
  var f = this.us_1.xk();
  set_0(this.ys_1.dataset, 'tick', '' + f.vp_1);
  var tmp_2 = this.ys_1.classList;
  tmp_2.toggle('warm', (game == null ? null : game.ej()) === true);
  var tmp_3 = this.ys_1.classList;
  var tmp_4;
  if ((game == null ? null : game.ej()) === true) {
    tmp_4 = game.ci_1 === 0;
  } else {
    tmp_4 = false;
  }
  tmp_3.toggle('first', tmp_4);
  var tmp_5 = this.ys_1.classList;
  tmp_5.toggle('slow', (game == null ? null : game.as()) === true);
  var tmp_6;
  switch (this.us_1.hg_1.bk_1.w1_1) {
    case 0:
      tmp_6 = 'Space';
      break;
    case 1:
      tmp_6 = 'Press';
      break;
    case 2:
      tmp_6 = null;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  var key = tmp_6;
  var tmp_7;
  if ((game == null ? null : game.wk()) === true) {
    tmp_7 = -1;
  } else {
    var tmp6_elvis_lhs = game == null ? null : game.ci_1;
    tmp_7 = tmp6_elvis_lhs == null ? -1 : tmp6_elvis_lhs;
  }
  var tmp_8 = tmp_7;
  var tmp_9;
  if (game == null) {
    tmp_9 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_10;
    if (game.ci_1 >= 0) {
      tmp_10 = game;
    } else {
      tmp_10 = null;
    }
    tmp_9 = tmp_10;
  }
  var tmp_11 = tmp_9;
  var tmp_12;
  if (equals(game == null ? null : game.bi_1, Phase_SHOW_getInstance())) {
    tmp_12 = true;
  } else {
    tmp_12 = this.us_1.dh_1.equals(Place_WATCH_getInstance());
  }
  var tmp_13 = tmp_12;
  var tmp_14;
  if (game == null) {
    tmp_14 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_15;
    if (game.as() || game.ds()) {
      tmp_15 = game;
    } else {
      tmp_15 = null;
    }
    tmp_14 = tmp_15;
  }
  var tmp10_safe_receiver = tmp_14;
  var tmp_16 = tmp10_safe_receiver == null ? null : tmp10_safe_receiver.fs();
  var tmp12_elvis_lhs = game == null ? null : game.es();
  var tmp_17 = tmp12_elvis_lhs == null ? 1.0 : tmp12_elvis_lhs;
  this.zs_1.xu(f, tmp_8, time, tmp_11, key, tmp_13, tmp_16, tmp_17, game == null ? null : game.ui_1);
  telling(this, game);
  find_0(this, 'mute').classList.toggle('off', this.us_1.ig_1.tj_1);
  find_0(this, 'mute').classList.toggle('asleep', this.us_1.ig_1.wf() && this.us_1.hg_1.bk_1.equals(Kind_PAD_getInstance()) && !this.us_1.ig_1.tj_1);
  this.ys_1.classList.toggle('down', this.ct_1.scrollTop > 30);
  status(this, f, game);
  var soon = this.us_1.hm();
  find_0(this, 'leaving').hidden = soon == null;
  if (!(soon == null)) {
    say(this, 'leaving', 'Still there? ' + soon);
  }
  if (!this.us_1.dh_1.equals(Place_END_getInstance()) && !this.us_1.dh_1.equals(Place_KEEP_getInstance())) {
    // Inline function 'kotlin.collections.minusAssign' call
    this.xs_1.p3('end');
    var tmp14_safe_receiver = this.it_1;
    if (tmp14_safe_receiver == null)
      null;
    else {
      tmp14_safe_receiver.bp();
    }
    this.it_1 = null;
  }
  switch (this.us_1.dh_1.w1_1) {
    case 0:
      title_0(this);
      break;
    case 1:
      banner(this);
      break;
    case 3:
      sides(this);
      break;
    case 4:
      call(this, ensureNotNull(game));
      live(this, game);
      if (game.ci_1 >= 0) {
        card(this, game);
      }

      break;
    case 5:
    case 2:
      end_0(this, time);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
};
function enter_0($this) {
  $this.mu_1('staff-door').hidden = true;
  $this.ru_1.value = $this.lu_1.kg_1.hn();
  var tmp0_safe_receiver = $this.lu_1.kg_1.bl();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.toString();
  $this.nu_1.value = tmp1_elvis_lhs == null ? $this.lu_1.kg_1.cl() ? 'day' : '' : tmp1_elvis_lhs;
  $this.ou_1.value = $this.lu_1.kg_1.dn();
  var iterator = $this.pu_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var s = iterator.i();
    s.value = $this.lu_1.kg_1.fn().j(i);
  }
  ask($this, false);
  $this.mu_1('staff').hidden = false;
  wait($this);
  $this.nu_1.focus();
}
function wait($this) {
  window.clearTimeout($this.tu_1);
  var tmp = $this;
  var tmp_0 = window;
  tmp.tu_1 = tmp_0.setTimeout(Staff$wait$lambda($this), $this.mu_1('staff-door').hidden ? 120000 : 20000);
}
function ask($this, sure) {
  $this.qu_1.classList.toggle('sure', sure);
  $this.qu_1.textContent = sure ? 'Yes, save the table and forget ' + $this.lu_1.jg_1.k() + ' runs' : 'Empty the board';
}
function Companion_26() {
  this.yu_1 = 'day';
  this.zu_1 = 20000;
  this.av_1 = 120000;
}
var Companion_instance_26;
function Companion_getInstance_26() {
  return Companion_instance_26;
}
function Staff$lambda(_destruct__k2r9zo) {
  var i = _destruct__k2r9zo.y7();
  var m = _destruct__k2r9zo.z7();
  return '<option value="' + i + '">Only ' + m.ab_1 + '<\/option>';
}
function Staff$lambda_0($save) {
  return function (it) {
    $save();
    return Unit_instance;
  };
}
function Staff$lambda_1(this$0) {
  return function (it) {
    this$0.wu();
    return Unit_instance;
  };
}
function Staff$lambda_2(this$0) {
  return function (it) {
    this$0.wu();
    return Unit_instance;
  };
}
function Staff$lambda_3(this$0) {
  return function (it) {
    var tmp;
    if (this$0.su_1.value === this$0.lu_1.kg_1.hn()) {
      enter_0(this$0);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function Staff$lambda_4(this$0) {
  return function (it) {
    wait(this$0);
    return Unit_instance;
  };
}
function Staff$lambda_5(this$0, $save) {
  return function (it) {
    var tmp;
    if (this$0.qu_1.classList.contains('sure')) {
      $save();
      this$0.lu_1.s2();
      ask(this$0, false);
      tmp = Unit_instance;
    } else {
      ask(this$0, true);
      tmp = Unit_instance;
    }
    return tmp;
  };
}
function Staff$wait$lambda(this$0) {
  return function () {
    this$0.wu();
    return Unit_instance;
  };
}
function Staff(app, find, save) {
  this.lu_1 = app;
  this.mu_1 = find;
  var tmp = this;
  var tmp_0 = this.mu_1('staff-roof');
  tmp.nu_1 = tmp_0 instanceof HTMLSelectElement ? tmp_0 : THROW_CCE();
  var tmp_1 = this;
  var tmp_2 = this.mu_1('staff-event');
  tmp_1.ou_1 = tmp_2 instanceof HTMLInputElement ? tmp_2 : THROW_CCE();
  var tmp_3 = this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(2);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 2)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp_4 = this.mu_1('staff-side-' + index);
      var tmp$ret$4 = tmp_4 instanceof HTMLInputElement ? tmp_4 : THROW_CCE();
      list.f(tmp$ret$4);
    }
     while (inductionVariable < 2);
  tmp_3.pu_1 = list;
  this.qu_1 = this.mu_1('staff-clear');
  var tmp_5 = this;
  var tmp_6 = this.mu_1('staff-lock');
  tmp_5.ru_1 = tmp_6 instanceof HTMLInputElement ? tmp_6 : THROW_CCE();
  var tmp_7 = this;
  var tmp_8 = this.mu_1('staff-key');
  tmp_7.su_1 = tmp_8 instanceof HTMLInputElement ? tmp_8 : THROW_CCE();
  var tmp_9 = '<option value="">Start on ' + get_MAPS().j(0).ab_1 + '<\/option><option value="day">Another one every day<\/option>';
  var tmp_10 = withIndex(get_MAPS());
  this.nu_1.innerHTML = tmp_9 + joinToString_0(tmp_10, '', VOID, VOID, VOID, VOID, Staff$lambda);
  var tmp_11 = this.mu_1('staff-save');
  tmp_11.onclick = Staff$lambda_0(save);
  var tmp_12 = this.mu_1('staff-close');
  tmp_12.onclick = Staff$lambda_1(this);
  var tmp_13 = this.mu_1('staff-back');
  tmp_13.onclick = Staff$lambda_2(this);
  this.su_1.oninput = Staff$lambda_3(this);
  var _iterator__ex2g4s = listOf_0(['staff', 'staff-door']).g();
  while (_iterator__ex2g4s.h()) {
    var sheet = _iterator__ex2g4s.i();
    var _iterator__ex2g4s_0 = listOf_0(['pointerdown', 'keydown', 'input']).g();
    while (_iterator__ex2g4s_0.h()) {
      var e = _iterator__ex2g4s_0.i();
      var tmp_14 = this.mu_1(sheet);
      tmp_14.addEventListener(e, Staff$lambda_4(this));
    }
  }
  this.qu_1.onclick = Staff$lambda_5(this, save);
  this.tu_1 = 0;
}
protoOf(Staff).uu = function () {
  if (!this.lu_1.yl())
    return Unit_instance;
  this.lu_1.fh_1 = true;
  wait(this);
  // Inline function 'kotlin.text.isEmpty' call
  var this_0 = this.lu_1.kg_1.hn();
  if (charSequenceLength(this_0) === 0)
    return enter_0(this);
  this.su_1.value = '';
  this.mu_1('staff-door').hidden = false;
  this.su_1.focus();
};
protoOf(Staff).wu = function () {
  this.lu_1.fh_1 = false;
  window.clearTimeout(this.tu_1);
  if (!this.mu_1('staff-door').hidden) {
    this.mu_1('staff-door').hidden = true;
    return Unit_instance;
  }
  this.lu_1.kg_1.gn(this.ru_1.value);
  this.lu_1.kg_1.zm(toIntOrNull(this.nu_1.value));
  this.lu_1.kg_1.bn(this.nu_1.value === 'day');
  this.lu_1.kg_1.cn(this.ou_1.value);
  // Inline function 'kotlin.collections.map' call
  var this_0 = this.pu_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = item.value;
    destination.f(tmp$ret$2);
  }
  this.lu_1.kg_1.en(destination);
  this.mu_1('staff').hidden = true;
  this.lu_1.jj(true);
};
function set_0(_this__u8e3s4, key, value) {
  _init_properties_Screen_kt__f22s6s();
  // Inline function 'kotlin.js.asDynamic' call
  if (_this__u8e3s4[key] != value) {
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[key] = value;
  }
}
var properties_initialized_Screen_kt_wt9yem;
function _init_properties_Screen_kt__f22s6s() {
  if (!properties_initialized_Screen_kt_wt9yem) {
    properties_initialized_Screen_kt_wt9yem = true;
    POWERS = mapOf([to(Runner_BRICK_getInstance(), 'Leaves a brick on a plate, so its gate stays open.'), to(Runner_SPAN_getInstance(), 'Lays a bridge over a gap, for everyone.'), to(Runner_BOLT_getInstance(), 'Leaps ahead, over gaps too.'), to(Runner_MIST_getInstance(), 'Leaves fog. For 4 seconds, owls can\u2019t see into it.'), to(Runner_JIG_getInstance(), 'Leaves a dummy. Owls stare at it for 4 seconds, so run!')]);
    DEEDS = listOf_0(['Brick', 'Bridge', 'Leap', 'Fog', 'Dummy']);
  }
}
function Sound_init_$Init$($this) {
  Sound.call($this, new (window.AudioContext || window.webkitAudioContext)(), null);
  return $this;
}
function Sound_init_$Create$() {
  return Sound_init_$Init$(objectCreate(protoOf(Sound)));
}
function noise($this, seconds, shape) {
  var tmp = $this.mj_1.sampleRate;
  var rate = (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
  var n = numberToInt(rate * seconds);
  var buffer = $this.mj_1.createBuffer(1, n, rate);
  var data = buffer.getChannelData(0);
  var inductionVariable = 0;
  if (inductionVariable < n)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      data[i] = (Default_getInstance().v8() * 2 - 1) * shape(i / n);
    }
     while (inductionVariable < n);
  return buffer;
}
function part($this, who, step, loud) {
  var bar = step / 16 | 0;
  var at = step % 16 | 0;
  var chord = Companion_getInstance_27().dv_1.j(bar);
  switch (get_entries().j(who).w1_1) {
    case 0:
      switch (at) {
        case 0:
        case 6:
        case 8:
          thud($this, 0.55 * loud);
          break;
        case 4:
        case 12:
          breath($this, 0.12, 1800.0, 1400.0, 0.4 * loud);
          break;
        case 14:
          if ((bar % 2 | 0) === 1) {
            breath($this, 0.06, 1800.0, 1400.0, 0.25 * loud);
          }

          break;
        default:
          if ((at % 2 | 0) === 0) {
            breath($this, 0.03, 7000.0, 7000.0, 0.12 * loud);
          }

          break;
      }

      break;
    case 1:
      var tmp2_safe_receiver = getOrNull_0(Companion_getInstance_27().ev_1, at);
      if (tmp2_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        note($this, (chord.j(0) - 24 | 0) + tmp2_safe_receiver | 0, 0.24, 0.42 * loud, 'triangle', VOID, 700.0);
      }

      break;
    case 2:
      if ((at % 2 | 0) === 0 || at === 7 || at === 15) {
        note($this, chord.j(listOf_0([0, 2, 1, 3, 2, 1, 3, 2]).j(at / 2 | 0)) + 12 | 0, 0.13, 0.13 * loud, 'square', VOID, 2600.0, VOID, true);
      }

      break;
    case 3:
      if (at === 0 || at === 10) {
        var _iterator__ex2g4s = chord.g();
        while (_iterator__ex2g4s.h()) {
          var n = _iterator__ex2g4s.i();
          note($this, n, at === 0 ? 1.3 : 0.8, 0.055 * loud, 'sawtooth', VOID, 1100.0, 0.12, true);
        }
      }

      break;
    case 4:
      var tmp3_safe_receiver = getOrNull_0(Companion_getInstance_27().fv_1.j(bar), at);
      if (tmp3_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        note($this, tmp3_safe_receiver + 12 | 0, 0.35, 0.2 * loud, 'sine', VOID, VOID, VOID, true, true);
      }

      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
}
function tick($this, late) {
  return knock($this, 0.0, late ? 2400.0 : 1700.0, late ? 0.22 : 0.09);
}
function chime($this, count) {
  var n = Companion_getInstance_27().gv_1.j(coerceIn_0(count - 1 | 0, 0, 8));
  note($this, n, 0.5, 0.26, 'triangle', VOID, VOID, VOID, true, true);
  note($this, n + 12 | 0, 0.6, 0.12, 'sine', 0.05, VOID, VOID, true);
}
function hoot($this) {
  var _iterator__ex2g4s = listOf_0([to(0.0, 0.13), to(0.19, 0.34)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var at = _destruct__k2r9zo.y7();
    var long = _destruct__k2r9zo.z7();
    slide_0($this, 430.0, 330.0, long, 0.4, at);
  }
}
function note($this, key, long, loud, wave, at, cut, soft, hall, bell) {
  at = at === VOID ? 0.0 : at;
  cut = cut === VOID ? 0.0 : cut;
  soft = soft === VOID ? 0.004 : soft;
  hall = hall === VOID ? false : hall;
  bell = bell === VOID ? false : bell;
  var tmp = $this.mj_1.currentTime;
  var start = ((!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE()) + at;
  var gain = swell($this, start, long, loud, soft);
  // Inline function 'kotlin.math.pow' call
  var x = (key - 69 | 0) / 12.0;
  var pitch = 440 * Math.pow(2.0, x);
  voice($this, wave, pitch, start, long, cut > 0 ? filter($this, 'lowpass', cut, gain) : gain);
  if (bell) {
    voice($this, 'sine', pitch * 4, start, long * 0.35, swell($this, start, long * 0.35, loud * 0.35, 0.002));
  }
  if (hall) {
    gain.connect($this.pj_1);
  }
}
function slide_0($this, from, to, long, loud, at, wave) {
  wave = wave === VOID ? 'sine' : wave;
  var tmp = $this.mj_1.currentTime;
  var start = ((!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE()) + at;
  var o = voice($this, wave, from, start, long, swell($this, start, long, loud, 0.02));
  o.frequency.exponentialRampToValueAtTime(to, start + long);
}
function thud($this, loud) {
  var tmp = $this.mj_1.currentTime;
  var start = (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
  var o = voice($this, 'sine', 150.0, start, 0.2, swell($this, start, 0.2, loud, 0.002));
  o.frequency.exponentialRampToValueAtTime(45, start + 0.12);
}
function knock($this, at, pitch, loud) {
  loud = loud === VOID ? 0.25 : loud;
  var tmp = $this.mj_1.currentTime;
  var start = ((!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE()) + at;
  voice($this, 'sine', pitch, start, 0.04, swell($this, start, 0.04, loud, 0.001));
}
function breath($this, long, from, to, loud) {
  var tmp = $this.mj_1.currentTime;
  var start = (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
  var source = $this.mj_1.createBufferSource();
  source.buffer = $this.qj_1;
  source.loop = true;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = long / 4;
  var tmp$ret$0 = Math.min(0.05, b);
  var band = filter($this, 'bandpass', from, swell($this, start, long, loud, tmp$ret$0));
  band.frequency.exponentialRampToValueAtTime(to, start + long);
  source.connect(band);
  source.start(start);
  source.stop(start + long + 0.05);
}
function voice($this, wave, pitch, start, long, into) {
  var o = $this.mj_1.createOscillator();
  o.type = wave;
  o.frequency.setValueAtTime(pitch, start);
  o.connect(into);
  o.start(start);
  o.stop(start + long + 0.05);
  return o;
}
function swell($this, start, long, loud, soft) {
  var g = $this.mj_1.createGain();
  g.gain.setValueAtTime(1.0E-4, start);
  g.gain.linearRampToValueAtTime(loud, start + soft);
  g.gain.exponentialRampToValueAtTime(1.0E-4, start + long);
  g.connect($this.oj_1);
  return g;
}
function filter($this, type, pitch, into) {
  var f = $this.mj_1.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(pitch, $this.mj_1.currentTime);
  f.connect(into);
  return f;
}
function Companion_27() {
  Companion_instance_27 = this;
  this.bv_1 = 'nine.muted';
  this.cv_1 = 0.8;
  this.dv_1 = listOf_0([listOf_0([65, 69, 72, 76]), listOf_0([64, 69, 72, 76]), listOf_0([62, 65, 69, 72]), listOf_0([62, 65, 70, 74])]);
  this.ev_1 = listOf_0([0, null, null, 0, null, null, 7, null, 0, null, null, 12, null, 7, null, null]);
  this.fv_1 = listOf_0([listOf_0([77, null, null, 76, null, null, 72, null, null, null, 69, null, 72, null, null, null]), listOf_0([76, null, null, 74, null, null, 72, null, null, null, 69, null, 67, null, null, null]), listOf_0([69, null, null, 72, null, null, 74, null, null, null, 77, null, 76, null, null, null]), listOf_0([74, null, null, 72, null, null, 70, null, 72, null, 74, null, 77, null, 79, null])]);
  this.gv_1 = listOf_0([65, 67, 69, 72, 74, 77, 79, 81, 84]);
}
var Companion_instance_27;
function Companion_getInstance_27() {
  if (Companion_instance_27 == null)
    new Companion_27();
  return Companion_instance_27;
}
function Sound$lambda(it) {
  return 1.0;
}
function Sound$lambda_0(it) {
  // Inline function 'kotlin.math.pow' call
  var this_0 = 1 - it;
  return Math.pow(this_0, 3);
}
function Sound$lambda_1(this$0) {
  return function (it) {
    this$0.mj_1.resume();
    return Unit_instance;
  };
}
function Sound$wake$lambda($waiting, $then) {
  return function () {
    var tmp;
    if ($waiting._v) {
      $waiting._v = false;
      tmp = $then();
    }
    return Unit_instance;
  };
}
function Sound$wake$lambda_0($go) {
  return function (_unused_var__etf5q3) {
    $go();
    return Unit_instance;
  };
}
function Sound$wake$lambda_1($go) {
  return function (_unused_var__etf5q3) {
    $go();
    return Unit_instance;
  };
}
function Sound(context, tape) {
  Companion_getInstance_27();
  this.mj_1 = context;
  this.nj_1 = tape;
  this.oj_1 = this.mj_1.createGain();
  this.pj_1 = this.mj_1.createConvolver();
  this.rj_1 = -1;
  this.sj_1 = new Float64Array(get_entries().k());
  this.tj_1 = (this.nj_1 == null && !(Store_getInstance().qm('nine.muted') == null));
  var press = this.mj_1.createDynamicsCompressor();
  this.oj_1.gain.value = this.tj_1 ? 0 : 0.8;
  this.oj_1.connect(press);
  var tmp0_elvis_lhs = this.nj_1;
  press.connect(tmp0_elvis_lhs == null ? this.mj_1.destination : tmp0_elvis_lhs);
  var tmp = this;
  tmp.qj_1 = noise(this, 1.0, Sound$lambda);
  this.pj_1.buffer = noise(this, 1.3, Sound$lambda_0);
  var wet = this.mj_1.createGain();
  wet.gain.value = 0.22;
  this.pj_1.connect(wet);
  wet.connect(this.oj_1);
  if (this.nj_1 == null) {
    var _iterator__ex2g4s = listOf_0(['pointerdown', 'keydown']).g();
    while (_iterator__ex2g4s.h()) {
      var e = _iterator__ex2g4s.i();
      var tmp_0 = window;
      tmp_0.addEventListener(e, Sound$lambda_1(this));
    }
  }
}
protoOf(Sound).vu = function (value) {
  this.tj_1 = value;
  Store_getInstance().an('nine.muted', value ? '1' : null);
  this.oj_1.gain.setTargetAtTime(value ? 0 : 0.8, this.mj_1.currentTime, 0.02);
};
protoOf(Sound).wf = function () {
  return this.mj_1.state != 'running';
};
protoOf(Sound).ju = function (then) {
  if (!this.wf())
    return then();
  var waiting = {_v: true};
  var go = Sound$wake$lambda(waiting, then);
  var tmp = Sound$wake$lambda_0(go);
  this.mj_1.resume().then(tmp, Sound$wake$lambda_1(go));
  window.setTimeout(go, 400);
};
protoOf(Sound).wo = function () {
  return this.mj_1.state == 'running' ? new Sound(this.mj_1, this.mj_1.createMediaStreamDestination()) : null;
};
protoOf(Sound).yo = function () {
  return this.nj_1.stream;
};
protoOf(Sound).yk = function (f) {
  if (this.mj_1.state != 'running')
    return Unit_instance;
  var _iterator__ex2g4s = f.wp_1.g();
  while (_iterator__ex2g4s.h()) {
    var b = _iterator__ex2g4s.i();
    var on = f.zp_1 || (b.gp_1 && b.jp_1 < 0);
    this.sj_1[b.cp_1] = on ? 1.0 : this.sj_1[b.cp_1] * 0.9;
  }
  var step = imul_0(f.vp_1, 64) / 540 | 0;
  if (!(step === this.rj_1) && step < 64) {
    this.rj_1 = step;
    var _iterator__ex2g4s_0 = f.wp_1.g();
    while (_iterator__ex2g4s_0.h()) {
      var b_0 = _iterator__ex2g4s_0.i();
      if (this.sj_1[b_0.cp_1] > 0.15) {
        part(this, b_0.cp_1, step, this.sj_1[b_0.cp_1]);
      }
    }
    if ((step % 4 | 0) === 0) {
      tick(this, (540 - f.vp_1 | 0) <= 180);
    }
  }
  var _iterator__ex2g4s_1 = f.iq_1.g();
  while (_iterator__ex2g4s_1.h()) {
    var e = _iterator__ex2g4s_1.i();
    switch (e.dg_1.w1_1) {
      case 0:
        // Inline function 'kotlin.collections.count' call

        var count = 0;
        var indexedObject = f.xp_1;
        var inductionVariable = 0;
        var last = indexedObject.length;
        while (inductionVariable < last) {
          var element = indexedObject[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (element >= 0) {
            count = count + 1 | 0;
          }
        }

        var tmp$ret$0 = count;
        chime(this, tmp$ret$0);
        break;
      case 3:
        hoot(this);
        break;
      case 1:
        note(this, 57, 0.12, 0.25, 'square', VOID, 900.0);
        note(this, 64, 0.2, 0.25, 'square', 0.09, 1200.0);
        break;
      case 2:
        note(this, 45, 0.18, 0.3, 'square', VOID, 700.0);
        break;
      case 4:
        thud(this, 0.7);
        break;
      case 5:
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            knock(this, i * 0.05, 900.0 + imul_0(i, 160));
          }
           while (inductionVariable_0 <= 3);
        break;
      case 6:
        breath(this, 0.3, 500.0, 2600.0, 0.35);
        break;
      case 7:
        thud(this, 0.4);
        break;
      case 8:
        breath(this, 0.9, 2200.0, 300.0, 0.4);
        break;
      case 9:
        var inductionVariable_1 = 0;
        if (inductionVariable_1 <= 5)
          do {
            var i_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            note(this, 88 + imul_0(i_0 % 2 | 0, 4) | 0, 0.1, 0.12, 'triangle', i_0 * 0.06);
          }
           while (inductionVariable_1 <= 5);
        break;
      case 10:
        note(this, 50, 0.07, 0.2, 'square', VOID, 500.0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  }
};
protoOf(Sound).oq = function () {
  this.rj_1 = -1;
  fill(this.sj_1, 0.0);
  breath(this, 1.15, 600.0, 4200.0, 0.3);
  slide_0(this, 180.0, 1500.0, 0.6, 0.12, 0.0, 'sawtooth');
  slide_0(this, 1500.0, 240.0, 0.5, 0.12, 0.6, 'sawtooth');
};
protoOf(Sound).pq = function () {
  var iterator = listOf_0([77, 81, 84]).g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var n = iterator.i();
    note(this, n, 0.35, 0.2, 'triangle', i * 0.06, VOID, VOID, true, true);
  }
};
protoOf(Sound).zj = function () {
  return note(this, 76, 0.14, 0.16, 'triangle', VOID, VOID, VOID, true);
};
protoOf(Sound).uj = function (score) {
  this.rj_1 = -1;
  fill(this.sj_1, 0.0);
  var notes = score === 9 ? listOf_0([65, 69, 72, 77, 81, 84]) : score > 5 ? listOf_0([65, 69, 72, 77]) : listOf_0([65, 62, 57]);
  var iterator = notes.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var n = iterator.i();
    note(this, n + 12 | 0, 0.7, 0.24, 'triangle', i * 0.11, VOID, VOID, true, true);
  }
  if (score === 9) {
    var _iterator__ex2g4s = listOf_0([53, 60, 65, 69]).g();
    while (_iterator__ex2g4s.h()) {
      var n_0 = _iterator__ex2g4s.i();
      note(this, n_0, 2.2, 0.1, 'sawtooth', 0.66, 1800.0, 0.05, true);
    }
  }
};
function get_ROOFS() {
  _init_properties_Stage_kt__8urlv8();
  return ROOFS;
}
var ROOFS;
function fit($this, m) {
  var tmp = $this;
  // Inline function 'kotlin.math.min' call
  var a = window.devicePixelRatio;
  tmp.zt_1 = Math.min(a, 2.0);
  var w = numberToInt(window.innerWidth * $this.zt_1);
  var h = numberToInt(window.innerHeight * $this.zt_1);
  var r = $this.mt_1.getBoundingClientRect();
  var tmp0 = r.width / (m.db_1 + 0.2);
  // Inline function 'kotlin.math.min' call
  var b = r.height / (m.eb_1 + 0.9);
  var t = Math.min(tmp0, b) * $this.zt_1;
  var x = (r.left + r.width / 2) * $this.zt_1 - m.db_1 * t / 2;
  var y = (r.top + r.height / 2) * $this.zt_1 - (m.eb_1 - 0.7) * t / 2;
  $this.vt_1 = (r.top * $this.zt_1 - y) / t;
  if (m === $this.pt_1 && t === $this.st_1 && x === $this.tt_1 && y === $this.ut_1 && w === $this.lt_1.width && h === $this.lt_1.height)
    return Unit_instance;
  $this.lt_1.width = w;
  $this.lt_1.height = h;
  $this.pt_1 = m;
  $this.st_1 = t;
  $this.tt_1 = x;
  $this.ut_1 = y;
  var tmp_0 = $this;
  // Inline function 'kotlin.also' call
  var this_0 = canvas(w, h);
  var tmp0_0 = pen(this_0);
  var tmp2 = $this.tt_1;
  // Inline function 'nine.web.at' call
  var y_0 = $this.ut_1;
  tmp0_0.save();
  tmp0_0.translate(tmp2, y_0);
  if (!(t === 1.0)) {
    tmp0_0.scale(t, t);
  }
  roofs($this, tmp0_0, m);
  tmp0_0.restore();
  tmp_0.qt_1 = this_0;
  var tmp_1 = $this;
  // Inline function 'kotlin.also' call
  var this_1 = canvas((w / 2 | 0) + 1 | 0, (h / 2 | 0) + 1 | 0);
  clouds($this, pen(this_1), this_1.width, this_1.height);
  tmp_1.rt_1 = this_1;
}
function _get_sight__bexhrg($this) {
  var m = ensureNotNull($this.pt_1);
  var tmp0_safe_receiver = $this.au_1;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if ($this.yt_1 > 1) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp1_safe_receiver = tmp;
  var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.de_1;
  var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : get_tiles(tmp2_safe_receiver);
  var tmp_1;
  if (tmp3_elvis_lhs == null) {
    return rangeTo(0.0, m.db_1);
  } else {
    tmp_1 = tmp3_elvis_lhs;
  }
  var x = tmp_1;
  // Inline function 'kotlin.math.max' call
  var b = x - (x + $this.tt_1 / $this.st_1) / $this.yt_1;
  var tmp_2 = Math.max(0.0, b);
  var tmp0 = m.db_1;
  // Inline function 'kotlin.math.min' call
  var b_0 = x + (($this.lt_1.width - $this.tt_1) / $this.st_1 - x) / $this.yt_1;
  var tmp$ret$3 = Math.min(tmp0, b_0);
  return rangeTo(tmp_2, tmp$ret$3);
}
function lens($this, on) {
  if (!(on == null))
    $this.au_1 = on;
  $this.yt_1 = $this.yt_1 + ((!(on == null) && !$this.ot_1 ? 1.5 : 1.0) - $this.yt_1) * 0.07;
  if ($this.yt_1 < 1.002) {
    if (!($this.lt_1.style.transform === '')) {
      $this.lt_1.style.transform = '';
    }
    return Unit_instance;
  }
  var tmp0_elvis_lhs = $this.au_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var m = tmp;
  $this.lt_1.style.transformOrigin = '' + 100 * ($this.tt_1 + get_tiles(m.de_1) * $this.st_1) / $this.lt_1.width + '% ' + 100 * ($this.ut_1 + get_tiles(m.ee_1) * $this.st_1) / $this.lt_1.height + '%';
  $this.lt_1.style.transform = 'scale(' + $this.yt_1 + ')';
}
function names($this, $receiver, f, brim, sight) {
  sight = sight === VOID ? rangeTo(0.0, f.up_1.db_1) : sight;
  var iterator = f.up_1.gb_1.g();
  var index = 0;
  $l$loop: while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    var age = f.vp_1 - f.xp_1[i] | 0;
    if (f.xp_1[i] < 0 || age > 48)
      continue $l$loop;
    // Inline function 'kotlin.math.min' call
    var b = age / 6.0;
    var grown = Math.min(1.0, b);
    var high = get_tiles(l.rb_1) - 1.15 - 0.35 * grown - (i % 2 | 0) * 0.6;
    var y = l.tb() === 0 || get_tiles(l.rb_1) - 2.95 < brim ? get_tiles(l.rb_1) + 0.95 + (i % 2 | 0) * 0.6 * grown : high;
    var tmp2 = coerceIn(get_tiles(l.qb_1), sight.g9() + 1.3, sight.h9() - 1.3);
    // Inline function 'nine.web.at' call
    var scale = 0.4 + 0.6 * grown;
    $receiver.save();
    $receiver.translate(tmp2, y);
    if (!(scale === 1.0)) {
      $receiver.scale(scale, scale);
    }
    // Inline function 'kotlin.math.min' call
    var b_0 = (48 - age | 0) / 12.0;
    $receiver.globalAlpha = Math.min(1.0, b_0);
    $receiver.rotate((i % 2 | 0) === 0 ? -0.06 : 0.06);
    $receiver.font = "0.95px 'Lilita One'";
    // Inline function 'org.w3c.dom.CENTER' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    $receiver.textAlign = 'center';
    $receiver.strokeStyle = '#1b2140';
    $receiver.lineWidth = 0.28;
    $receiver.strokeText(get_entries().j(f.yp_1[i]).pf_1 + '!', 0.0, 0.0);
    $receiver.fillStyle = get_TINTS().j(f.yp_1[i]);
    $receiver.fillText(get_entries().j(f.yp_1[i]).pf_1 + '!', 0.0, 0.0);
    $receiver.globalAlpha = 1.0;
    $receiver.restore();
  }
}
function glow($this, $receiver, x, y, r) {
  var g = $receiver.createRadialGradient(x, y, 0.0, x, y, r);
  g.addColorStop(0.0, 'rgba(255,205,60,.75)');
  g.addColorStop(1.0, 'rgba(255,205,60,0)');
  $receiver.fillStyle = g;
  $receiver.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function saved($this, $receiver, f, m) {
  var age = f.vp_1 - m.ce_1 | 0;
  if (m.zd_1.equals(Kind_RESCUE_getInstance()) && (0 <= age ? age <= 60 : false)) {
    var _iterator__ex2g4s = take(m.be_1, 1).g();
    while (_iterator__ex2g4s.h()) {
      var who = _iterator__ex2g4s.i();
      // Inline function 'kotlin.let' call
      var it = f.wp_1.j(who);
      over($this, $receiver, get_tiles(it.dp_1), get_tiles(it.ep_1), 'Saved!', VOID, VOID, true);
    }
  }
}
function over($this, $receiver, x, y, text, color, ink, big, up) {
  color = color === VOID ? '#1f9d57' : color;
  ink = ink === VOID ? '#fff' : ink;
  big = big === VOID ? false : big;
  up = up === VOID ? 0.0 : up;
  var high = y - 1.7 - up;
  pill($this, $receiver, x, high - 0.35 * _get_readable__64444b($this) < $this.vt_1 ? y + 0.95 : high, text, color, ink, big);
}
function overhead($this, $receiver, f, me, time, key) {
  var tmp0_elvis_lhs = getOrNull_0(f.wp_1, me);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var b = tmp;
  if (b.hp_1 > 0)
    return Unit_instance;
  if (b.np_1 >= 0 && (f.vp_1 - b.np_1 | 0) < 50) {
    over($this, $receiver, get_tiles(b.dp_1), get_tiles(b.ep_1), b.lp_1 === 0 ? 'All used up' : nope($this, f, b), '#fff8ea', '#1b2140');
  } else if (!(key == null) && $this.wt_1 && b.lp_1 === get_entries().j(me).qf_1) {
    keycap($this, $receiver, key, get_tiles(b.dp_1), get_tiles(b.ep_1) + (get_tiles(b.ep_1) - 2.3 < $this.vt_1 ? 1.05 : -1.75), time);
  } else if (b.jp_1 < 0 && b.ip_1 === 0) {
    var inductionVariable = 0;
    var last = b.mp_1;
    if (inductionVariable < last)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp2 = get_tiles(b.dp_1) + (k - (b.mp_1 - 1 | 0) / 2.0) * 0.44;
        // Inline function 'nine.web.at' call
        var y = get_tiles(b.ep_1) - 1.2;
        $receiver.save();
        $receiver.translate(tmp2, y);
        if (!(1.25 === 1.0)) {
          $receiver.scale(1.25, 1.25);
        }
        match($this, $receiver);
        $receiver.restore();
      }
       while (inductionVariable < last);
  }
}
function nope($this, f, b) {
  var tmp;
  switch (get_entries().j(b.cp_1).w1_1) {
    case 0:
      var tmp_0;
      if (beside($this, f, b, Stage$nope$lambda(f))) {
        tmp_0 = 'A little closer';
      } else {
        tmp_0 = 'No plate here';
      }

      tmp = tmp_0;
      break;
    case 1:
      var tmp_1;
      if (beside($this, f, b, Stage$nope$lambda_0(f))) {
        tmp_1 = 'Too wide for a bridge';
      } else {
        tmp_1 = 'No gap here';
      }

      tmp = tmp_1;
      break;
    case 2:
      var tmp_2;
      // Inline function 'kotlin.floorDiv' call

      var this_0 = b.dp_1 + (imul_0(cosine(b.fp_1), 3072) / 1024 | 0) | 0;
      var q = this_0 / 1024 | 0;
      if ((this_0 ^ 1024) < 0 && !(imul_0(q, 1024) === this_0)) {
        q = q - 1 | 0;
      }

      var tmp_3 = q;
      // Inline function 'kotlin.floorDiv' call

      var this_1 = b.ep_1 + (imul_0(sine(b.fp_1), 3072) / 1024 | 0) | 0;
      var q_0 = this_1 / 1024 | 0;
      if ((this_1 ^ 1024) < 0 && !(imul_0(q_0, 1024) === this_1)) {
        q_0 = q_0 - 1 | 0;
      }

      var tmp$ret$1 = q_0;
      if (f.up_1.nb(tmp_3, tmp$ret$1)) {
        tmp_2 = 'Too far to leap';
      } else {
        tmp_2 = 'No room to land';
      }

      tmp = tmp_2;
      break;
    default:
      tmp = f.zp_1 ? 'The owls are asleep' : 'Too far from an owl';
      break;
  }
  return tmp;
}
function beside($this, f, b, such) {
  var here = new Spot(b.dp_1, b.ep_1);
  var tmp0 = numberRangeToNumber(-1, 1);
  var tmp$ret$0;
  $l$block_2: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_2;
    }
    var inductionVariable = tmp0.v_1;
    var last = tmp0.w_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var r = element;
        var tmp0_0 = numberRangeToNumber(-1, 1);
        var tmp$ret$2;
        $l$block_1: {
          // Inline function 'kotlin.collections.any' call
          var tmp_0;
          if (isInterface(tmp0_0, Collection)) {
            tmp_0 = tmp0_0.l();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$2 = false;
            break $l$block_1;
          }
          var inductionVariable_0 = tmp0_0.v_1;
          var last_0 = tmp0_0.w_1;
          if (inductionVariable_0 <= last_0)
            do {
              var element_0 = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var c = element_0;
              var tmp_1;
              var tmp_2;
              var containsUpper = f.up_1.db_1;
              var containsArg = here.sb() + c | 0;
              if (0 <= containsArg ? containsArg < containsUpper : false) {
                var containsUpper_0 = f.up_1.eb_1;
                var containsArg_0 = here.tb() + r | 0;
                tmp_2 = 0 <= containsArg_0 ? containsArg_0 < containsUpper_0 : false;
              } else {
                tmp_2 = false;
              }
              if (tmp_2) {
                tmp_1 = such(here.sb() + c | 0, here.tb() + r | 0);
              } else {
                tmp_1 = false;
              }
              if (tmp_1) {
                tmp$ret$2 = true;
                break $l$block_1;
              }
            }
             while (!(element_0 === last_0));
          tmp$ret$2 = false;
        }
        if (tmp$ret$2) {
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
       while (!(element === last));
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
}
function worth($this, f, b, game) {
  var tmp;
  switch (get_entries().j(b.cp_1).w1_1) {
    case 0:
    case 1:
      tmp = true;
      break;
    case 2:
      var tmp0 = f.jq_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.l();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (overSky($this, f, element)) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }

      tmp = tmp$ret$0;
      break;
    case 3:
      tmp = worth$danger(f, game, b, 1900);
      break;
    case 4:
      tmp = worth$danger(f, game, b, 16384);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function changes($this, $receiver, f, before, me) {
  var _iterator__ex2g4s = f.wp_1.g();
  while (_iterator__ex2g4s.h()) {
    var b = _iterator__ex2g4s.i();
    var age = f.kq(b, before) - 12 | 0;
    if (0 <= age ? age <= 60 : false) {
      over($this, $receiver, get_tiles(b.dp_1), get_tiles(b.ep_1), 'Saved!', VOID, VOID, true, age * 0.008);
    }
  }
  var b_0 = f.wp_1.j(me);
  if (b_0.pp_1 >= 0 && (f.vp_1 - b_0.pp_1 | 0) < 40 && f.xp_1[b_0.op_1] < 0) {
    var l = f.up_1.gb_1.j(b_0.op_1);
    pill($this, $receiver, get_tiles(l.qb_1), get_tiles(l.rb_1) + (l.tb() >= (f.up_1.eb_1 - 2 | 0) ? -2.3 - 0.35 * _get_readable__64444b($this) : 0.75), get_entries().j(before.yp_1[b_0.op_1]).pf_1 + ' lights this one', '#fff8ea', '#1b2140');
  }
}
function pill($this, $receiver, x, y, text, color, ink, big) {
  big = big === VOID ? false : big;
  $receiver.font = big ? "0.5px 'Lilita One'" : '700 0.4px Figtree';
  var w = $receiver.measureText(text).width + 0.5;
  var k = _get_readable__64444b($this);
  // Inline function 'nine.web.at' call
  var x_0 = coerceIn(x, _get_sight__bexhrg($this).g9() + k * w / 2, _get_sight__bexhrg($this).h9() - k * w / 2);
  $receiver.save();
  $receiver.translate(x_0, y);
  if (!(k === 1.0)) {
    $receiver.scale(k, k);
  }
  // Inline function 'org.w3c.dom.CENTER' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  $receiver.textAlign = 'center';
  // Inline function 'nine.web.inked' call
  $receiver.beginPath();
  box($receiver, -w / 2, -0.32, w, 0.62, 0.16);
  $receiver.fillStyle = color;
  $receiver.fill();
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.055;
  $receiver.stroke();
  $receiver.fillStyle = ink;
  $receiver.fillText(text, 0.0, big ? 0.16 : 0.12);
  $receiver.restore();
}
function dial($this, $receiver, left, color, time) {
  if (left < 0.2 && time * 6 % 1 < 0.4)
    return Unit_instance;
  // Inline function 'nine.web.inked' call
  $receiver.beginPath();
  oval($receiver, 0.0, 0.0, 0.27);
  $receiver.fillStyle = '#fff8ea';
  $receiver.fill();
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.06;
  $receiver.stroke();
  // Inline function 'nine.web.fill' call
  $receiver.fillStyle = color;
  $receiver.beginPath();
  $receiver.moveTo(0.0, 0.0);
  $receiver.arc(0.0, 0.0, 0.21, -3.141592653589793 / 2, -3.141592653589793 / 2 + 2 * 3.141592653589793 * left);
  $receiver.closePath();
  $receiver.fill();
}
function _get_readable__64444b($this) {
  return coerceIn(30 * $this.zt_1 / $this.st_1, 1.0, 1.55);
}
function keycap($this, $receiver, label, x, y, time) {
  // Inline function 'nine.web.at' call
  $receiver.save();
  $receiver.translate(x, y);
  if (!(1.0 === 1.0)) {
    $receiver.scale(1.0, 1.0);
  }
  $receiver.font = "0.52px 'Lilita One'";
  // Inline function 'org.w3c.dom.CENTER' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  $receiver.textAlign = 'center';
  var w = $receiver.measureText(label).width + 0.6;
  var down = time * 2.5 % 1 < 0.35 ? 0.1 : 0.0;
  // Inline function 'nine.web.inked' call
  $receiver.beginPath();
  box($receiver, -w / 2, -0.38, w, 0.86, 0.2);
  $receiver.fillStyle = '#1b2140';
  $receiver.fill();
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.055;
  $receiver.stroke();
  // Inline function 'nine.web.inked' call
  $receiver.beginPath();
  box($receiver, -w / 2, -0.5 + down, w, 0.8, 0.2);
  $receiver.fillStyle = '#ffd23f';
  $receiver.fill();
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.055;
  $receiver.stroke();
  $receiver.fillStyle = '#1b2140';
  $receiver.fillText(label, 0.0, 0.08 + down);
  $receiver.restore();
  return Unit_instance;
}
function wanted($this, $receiver, f, me, time, before) {
  var tmp;
  if ($this.ot_1) {
    tmp = 0.0;
  } else {
    // Inline function 'kotlin.math.sin' call
    var x = time * 4;
    // Inline function 'kotlin.math.abs' call
    var x_0 = Math.sin(x);
    tmp = Math.abs(x_0) * 0.28;
  }
  var hop = tmp;
  var iterator = f.up_1.gb_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    if (before == null || before.xp_1[i] < 0) {
      var tmp0 = f.up_1.gb_1;
      var tmp$ret$2;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.l();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$2 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          var tmp_1;
          if (element.sb() === l.sb()) {
            var containsArg = l.tb() - element.tb() | 0;
            tmp_1 = 1 <= containsArg ? containsArg <= 3 : false;
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$2 = true;
            break $l$block_0;
          }
        }
        tmp$ret$2 = false;
      }
      var tight = tmp$ret$2;
      var side = l.sb() === 0 ? 1 : -1;
      var tmp2 = get_tiles(l.qb_1) + (tight ? side * (0.95 + hop) : 0.0);
      // Inline function 'nine.web.at' call
      var y = get_tiles(l.rb_1) + (tight ? -0.25 : l.tb() === 0 ? 0.85 + hop : -1.45 - hop);
      $receiver.save();
      $receiver.translate(tmp2, y);
      if (!(1.0 === 1.0)) {
        $receiver.scale(1.0, 1.0);
      }
      if (tight) {
        $receiver.rotate(side * 3.141592653589793 / 2);
      } else if (l.tb() === 0) {
        $receiver.scale(1.0, -1.0);
      }
      // Inline function 'nine.web.inked' call
      $receiver.beginPath();
      corners($receiver, new Float64Array([-0.13, -0.42, 0.13, -0.42, 0.13, -0.05, 0.34, -0.05, 0.0, 0.34, -0.34, -0.05, -0.13, -0.05]));
      $receiver.fillStyle = '#ffd23f';
      $receiver.fill();
      $receiver.strokeStyle = '#1b2140';
      $receiver.lineWidth = 0.06;
      $receiver.stroke();
      $receiver.restore();
    }
  }
  var tmp0_elvis_lhs = getOrNull_0(f.wp_1, me);
  var tmp_2;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp_2 = tmp0_elvis_lhs;
  }
  var b = tmp_2;
  var here = new Spot(b.dp_1, b.ep_1);
  // Inline function 'kotlin.math.sin' call
  var x_1 = time * 6;
  var out = 0.95 + 0.14 * Math.sin(x_1);
  var inductionVariable = 0;
  if (inductionVariable <= 2)
    $l$loop: do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp_3 = here.sb();
      // Inline function 'kotlin.intArrayOf' call
      var col = tmp_3 + (new Int32Array([1, 0, -1, 0]))[k] | 0;
      var tmp_4 = here.tb();
      // Inline function 'kotlin.intArrayOf' call
      var row = tmp_4 + (new Int32Array([0, 1, 0, -1]))[k] | 0;
      if (f.up_1.nb(col, row) || f.up_1.mb(col, row))
        continue $l$loop;
      var tmp2_0 = get_tiles(b.dp_1);
      // Inline function 'nine.web.at' call
      var y_0 = get_tiles(b.ep_1) - 0.2;
      $receiver.save();
      $receiver.translate(tmp2_0, y_0);
      if (!(1.0 === 1.0)) {
        $receiver.scale(1.0, 1.0);
      }
      $receiver.rotate(k * 3.141592653589793 / 2);
      // Inline function 'nine.web.inked' call
      $receiver.beginPath();
      corners($receiver, new Float64Array([out, -0.24, out + 0.3, 0.0, out, 0.24]));
      $receiver.fillStyle = '#fff8ea';
      $receiver.fill();
      $receiver.strokeStyle = '#1b2140';
      $receiver.lineWidth = 0.05;
      $receiver.stroke();
      $receiver.restore();
    }
     while (inductionVariable <= 2);
}
function promised($this, $receiver, f, before) {
  if (before == null)
    return Unit_instance;
  var iterator = f.up_1.gb_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    if (before.xp_1[i] >= 0 && f.xp_1[i] < 0) {
      var tmp2 = get_tiles(l.qb_1);
      // Inline function 'nine.web.at' call
      var y = get_tiles(l.rb_1) - 1.2;
      $receiver.save();
      $receiver.translate(tmp2, y);
      if (!(1.0 === 1.0)) {
        $receiver.scale(1.0, 1.0);
      }
      // Inline function 'nine.web.inked' call
      $receiver.beginPath();
      oval($receiver, 0.0, 0.0, 0.26);
      $receiver.fillStyle = '#fff';
      $receiver.fill();
      $receiver.strokeStyle = '#1b2140';
      $receiver.lineWidth = 0.05;
      $receiver.stroke();
      // Inline function 'nine.web.line' call
      $receiver.strokeStyle = get_TINTS().j(before.yp_1[i]);
      $receiver.lineWidth = 0.11;
      $receiver.beginPath();
      $receiver.moveTo(-0.12, 0.01);
      $receiver.lineTo(-0.03, 0.1);
      $receiver.lineTo(0.13, -0.1);
      $receiver.stroke();
      $receiver.restore();
    }
  }
}
function pairs($this, $receiver, m) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var labels = ArrayList_init_$Create$();
  var low = m.eb_1 - 1.0;
  var inductionVariable = 0;
  if (inductionVariable < 4)
    $l$loop: do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp0_elvis_lhs = firstOrNull(pairs$all(m, k, GameMap$plateAt$ref(m)));
      var tmp;
      if (tmp0_elvis_lhs == null) {
        continue $l$loop;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var plate = tmp;
      var gate = pairs$all(m, k, GameMap$gateAt$ref(m));
      var to_0 = gate.j(gate.k() / 2 | 0);
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = [0.3, 0.2];
      $receiver.setLineDash(tmp$ret$1);
      var _iterator__ex2g4s = listOf_0([to('#fff', 0.16), to(get_PAIRS().j(k), 0.08)]).g();
      while (_iterator__ex2g4s.h()) {
        var _destruct__k2r9zo = _iterator__ex2g4s.i();
        var color = _destruct__k2r9zo.y7();
        var width = _destruct__k2r9zo.z7();
        // Inline function 'nine.web.line' call
        $receiver.strokeStyle = color;
        $receiver.lineWidth = width;
        $receiver.beginPath();
        seg($this, $receiver, plate.e8_1, plate.f8_1, to_0.e8_1, to_0.f8_1);
        $receiver.stroke();
      }
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$6 = [];
      $receiver.setLineDash(tmp$ret$6);
      pairs$label(low, $this, $receiver, labels, m, plate.e8_1, plate.f8_1, 'plate');
      pairs$label(low, $this, $receiver, labels, m, to_0.e8_1, to_0.f8_1, 'gate');
    }
     while (inductionVariable < 4);
  return labels;
}
function warning($this, $receiver, m, labels) {
  var lines = listOf_0(['If an owl sees you,', 'your lanterns go out']);
  var k = _get_readable__64444b($this);
  $receiver.font = '700 0.4px Figtree';
  // Inline function 'kotlin.collections.maxOf' call
  var iterator = lines.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var it = iterator.i();
  var maxValue = $receiver.measureText(it).width;
  while (iterator.h()) {
    var it_0 = iterator.i();
    var v = $receiver.measureText(it_0).width;
    // Inline function 'kotlin.comparisons.maxOf' call
    var a = maxValue;
    maxValue = Math.max(a, v);
  }
  var w = (maxValue + 0.6) * k;
  var h = 1.15 * k;
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = labels.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var x = element.y7();
    var y = element.z7();
    var list = listOf_0([to(x - 0.6 * k, y), to(x + 0.6 * k, y)]);
    addAll(destination, list);
  }
  var tmp = destination;
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = m.gb_1;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = tmp0.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    var list_0 = listOf_0([to(get_tiles(element_0.qb_1), get_tiles(element_0.rb_1) - 0.3), to(get_tiles(element_0.qb_1), get_tiles(element_0.rb_1) - 1.3)]);
    addAll(destination_0, list_0);
  }
  var tmp_0 = plus_0(tmp, destination_0);
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0_0 = m.ib_1;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = tmp0_0.g();
  while (_iterator__ex2g4s_1.h()) {
    var element_1 = _iterator__ex2g4s_1.i();
    var list_1 = listOf_0([to(get_tiles(element_1.ub_1.qb_1), get_tiles(element_1.ub_1.rb_1)), to(get_tiles(element_1.ub_1.qb_1), get_tiles(element_1.ub_1.rb_1) - 0.7)]);
    addAll(destination_1, list_1);
  }
  var tmp_1 = plus_0(tmp_0, destination_1);
  // Inline function 'kotlin.let' call
  var it_1 = first(m.hb_1);
  var tmp$ret$13 = listOf_0([to(get_tiles(it_1.qb_1), get_tiles(it_1.rb_1)), to(get_tiles(it_1.qb_1), get_tiles(it_1.rb_1) - 1.0)]);
  var tmp_2 = plus_0(tmp_1, tmp$ret$13);
  // Inline function 'kotlin.collections.filter' call
  var tmp0_1 = until(0, imul_0(m.db_1, m.eb_1));
  // Inline function 'kotlin.collections.filterTo' call
  var destination_2 = ArrayList_init_$Create$();
  var inductionVariable = tmp0_1.v_1;
  var last = tmp0_1.w_1;
  if (inductionVariable <= last)
    do {
      var element_2 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it_2 = element_2;
      if (m.pb(it_2 % m.db_1 | 0, it_2 / m.db_1 | 0) >= 0 || m.ob(it_2 % m.db_1 | 0, it_2 / m.db_1 | 0) >= 0) {
        destination_2.f(element_2);
      }
    }
     while (!(element_2 === last));
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_2, 10));
  var _iterator__ex2g4s_2 = destination_2.g();
  while (_iterator__ex2g4s_2.h()) {
    var item = _iterator__ex2g4s_2.i();
    var tmp$ret$20 = to((item % m.db_1 | 0) + 0.5, (item / m.db_1 | 0) + 0.8);
    destination_3.f(tmp$ret$20);
  }
  var taken = plus_0(tmp_2, destination_3);
  // Inline function 'kotlin.takeIf' call
  var this_0 = ensureNotNull(window.document.getElementById('act')).getBoundingClientRect();
  var tmp_3;
  if (this_0.width > 0) {
    tmp_3 = this_0;
  } else {
    tmp_3 = null;
  }
  var tmp0_safe_receiver = tmp_3;
  var tmp_4;
  if (tmp0_safe_receiver == null) {
    tmp_4 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_4 = to(((tmp0_safe_receiver.left + tmp0_safe_receiver.width / 2) * $this.zt_1 - $this.tt_1) / $this.st_1, ((tmp0_safe_receiver.top + tmp0_safe_receiver.height / 2) * $this.zt_1 - $this.ut_1) / $this.st_1);
  }
  var thumb = tmp_4;
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0_2 = warning$steps(m.db_1, w / 2);
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_4 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_3 = tmp0_2.g();
  while (_iterator__ex2g4s_3.h()) {
    var element_3 = _iterator__ex2g4s_3.i();
    // Inline function 'kotlin.collections.map' call
    var this_1 = warning$steps(m.eb_1 + 0.2, h / 2);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_4 = this_1.g();
    while (_iterator__ex2g4s_4.h()) {
      var item_0 = _iterator__ex2g4s_4.i();
      var tmp$ret$30 = to(element_3, item_0);
      destination_5.f(tmp$ret$30);
    }
    var list_2 = destination_5;
    addAll(destination_4, list_2);
  }
  var spots = destination_4;
  var tmp$ret$31;
  $l$block_0: {
    // Inline function 'kotlin.collections.minByOrNull' call
    var iterator_0 = spots.g();
    if (!iterator_0.h()) {
      tmp$ret$31 = null;
      break $l$block_0;
    }
    var minElem = iterator_0.i();
    if (!iterator_0.h()) {
      tmp$ret$31 = minElem;
      break $l$block_0;
    }
    var destruct = minElem;
    var x_0 = destruct.y7();
    var y_0 = destruct.z7();
    var minValue = imul_0(100, warning$covers(taken, w, h, thumb, x_0, y_0)) + warning$far(m, x_0, y_0);
    do {
      var e = iterator_0.i();
      var x_1 = e.y7();
      var y_1 = e.z7();
      var v_0 = imul_0(100, warning$covers(taken, w, h, thumb, x_1, y_1)) + warning$far(m, x_1, y_1);
      if (compareTo(minValue, v_0) > 0) {
        minElem = e;
        minValue = v_0;
      }
    }
     while (iterator_0.h());
    tmp$ret$31 = minElem;
  }
  var tmp1_elvis_lhs = tmp$ret$31;
  var tmp_5;
  if (tmp1_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp_5 = tmp1_elvis_lhs;
  }
  var _destruct__k2r9zo = tmp_5;
  var x_2 = _destruct__k2r9zo.y7();
  var y_2 = _destruct__k2r9zo.z7();
  // Inline function 'nine.web.at' call
  $receiver.save();
  $receiver.translate(x_2, y_2);
  if (!(k === 1.0)) {
    $receiver.scale(k, k);
  }
  // Inline function 'org.w3c.dom.CENTER' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  $receiver.textAlign = 'center';
  // Inline function 'nine.web.inked' call
  $receiver.beginPath();
  box($receiver, -w / k / 2, -h / k / 2, w / k, h / k, 0.18);
  $receiver.fillStyle = '#ff5247';
  $receiver.fill();
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.055;
  $receiver.stroke();
  $receiver.fillStyle = '#fff';
  var iterator_1 = lines.g();
  var index = 0;
  while (iterator_1.h()) {
    var i = index;
    index = index + 1 | 0;
    var t = iterator_1.i();
    $receiver.fillText(t, 0.0, -0.1 + i * 0.48);
  }
  $receiver.restore();
}
function seen($this, $receiver) {
  // Inline function 'nine.web.inked' call
  $receiver.beginPath();
  box($receiver, -0.62, -0.3, 1.24, 0.56, 0.16);
  $receiver.fillStyle = '#ff5247';
  $receiver.fill();
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.06;
  $receiver.stroke();
  $receiver.fillStyle = '#fff';
  $receiver.font = "0.42px 'Lilita One'";
  // Inline function 'org.w3c.dom.CENTER' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  $receiver.textAlign = 'center';
  $receiver.fillText('Seen!', 0.0, 0.13);
}
function match($this, $receiver) {
  // Inline function 'nine.web.line' call
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.13;
  $receiver.beginPath();
  seg($this, $receiver, 0.0, 0.0, 0.0, -0.2);
  $receiver.stroke();
  // Inline function 'nine.web.line' call
  $receiver.strokeStyle = '#e9c9a0';
  $receiver.lineWidth = 0.06;
  $receiver.beginPath();
  seg($this, $receiver, 0.0, 0.0, 0.0, -0.2);
  $receiver.stroke();
  // Inline function 'nine.web.inked' call
  $receiver.beginPath();
  $receiver.moveTo(0.0, -0.52);
  $receiver.quadraticCurveTo(0.16, -0.32, 0.0, -0.18);
  $receiver.quadraticCurveTo(-0.16, -0.32, 0.0, -0.52);
  $receiver.fillStyle = '#ffd23f';
  $receiver.fill();
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.045;
  $receiver.stroke();
}
function sparks($this, $receiver, f) {
  var iterator = f.up_1.gb_1.g();
  var index = 0;
  $l$loop: while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    var age = (f.vp_1 - f.xp_1[i] | 0) / 26.0;
    if (f.xp_1[i] < 0 || age > 1)
      continue $l$loop;
    $receiver.globalAlpha = 1 - age;
    var inductionVariable = 0;
    if (inductionVariable < 10)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = k * 3.141592653589793 / 5 + i;
        var from = 0.45 + 0.9 * age;
        var tmp2 = (k % 2 | 0) === 0 ? '#ffd23f' : get_TINTS().j(f.yp_1[i]);
        // Inline function 'nine.web.line' call
        var width = 0.1 * (1 - age) + 0.02;
        $receiver.strokeStyle = tmp2;
        $receiver.lineWidth = width;
        $receiver.beginPath();
        var tmp = get_tiles(l.qb_1);
        // Inline function 'kotlin.math.cos' call
        var tmp_0 = tmp + Math.cos(a) * from;
        var tmp_1 = get_tiles(l.rb_1) - 0.3;
        // Inline function 'kotlin.math.sin' call
        var tmp_2 = tmp_1 + Math.sin(a) * from;
        var tmp_3 = get_tiles(l.qb_1);
        // Inline function 'kotlin.math.cos' call
        var tmp_4 = tmp_3 + Math.cos(a) * (from + 0.28);
        var tmp_5 = get_tiles(l.rb_1) - 0.3;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$5 = Math.sin(a);
        seg($this, $receiver, tmp_0, tmp_2, tmp_4, tmp_5 + tmp$ret$5 * (from + 0.28));
        $receiver.stroke();
      }
       while (inductionVariable < 10);
    $receiver.globalAlpha = 1.0;
  }
  var _iterator__ex2g4s = f.wp_1.g();
  $l$loop_0: while (_iterator__ex2g4s.h()) {
    var b = _iterator__ex2g4s.i();
    var age_0 = (f.vp_1 - b.jp_1 | 0) / 45.0;
    if (b.jp_1 < 0 || age_0 > 1)
      continue $l$loop_0;
    var tmp2_0 = get_tiles(b.dp_1);
    // Inline function 'nine.web.at' call
    var y = get_tiles(b.ep_1) - 1.5 - age_0 * 0.5;
    $receiver.save();
    $receiver.translate(tmp2_0, y);
    if (!(1.0 === 1.0)) {
      $receiver.scale(1.0, 1.0);
    }
    // Inline function 'kotlin.math.min' call
    var b_0 = 3 - 3 * age_0;
    $receiver.globalAlpha = Math.min(1.0, b_0);
    seen($this, $receiver);
    $receiver.globalAlpha = 1.0;
    $receiver.restore();
  }
}
function finale($this, $receiver, f, time) {
  var since = ((f.vp_1 - max(f.xp_1) | 0) - 24 | 0) / 60.0;
  if (since <= 0 || $this.ot_1)
    return Unit_instance;
  var inductionVariable = 0;
  if (inductionVariable < 70)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = k * 0.618 % 1 * (f.up_1.db_1 + 6 | 0) - 3;
      // Inline function 'kotlin.math.sin' call
      var x = time * 2 + k;
      var x_0 = tmp + Math.sin(x) * 0.3;
      var y = (since * (2.6 + (k % 5 | 0) * 0.5) + k * 0.37) % (f.up_1.eb_1 + 4 | 0) - 3;
      // Inline function 'nine.web.at' call
      $receiver.save();
      $receiver.translate(x_0, y);
      if (!(1.0 === 1.0)) {
        $receiver.scale(1.0, 1.0);
      }
      $receiver.rotate(time * (1 + (k % 3 | 0) | 0) + k);
      // Inline function 'kotlin.math.min' call
      $receiver.globalAlpha = Math.min(1.0, since);
      // Inline function 'nine.web.fill' call
      $receiver.fillStyle = (k % 6 | 0) === 5 ? '#ffd23f' : get_TINTS().j(k % 5 | 0);
      $receiver.beginPath();
      var tmp_0 = -0.13;
      var tmp_1 = -0.07;
      // Inline function 'kotlin.math.cos' call
      var x_1 = time * 5 + k;
      var tmp_2 = tmp_1 * Math.cos(x_1);
      // Inline function 'kotlin.math.cos' call
      var x_2 = time * 5 + k;
      var tmp$ret$7 = Math.cos(x_2);
      box($receiver, tmp_0, tmp_2, 0.26, 0.14 * tmp$ret$7);
      $receiver.fill();
      $receiver.globalAlpha = 1.0;
      $receiver.restore();
    }
     while (inductionVariable < 70);
}
function rise($this, f, i) {
  if (!f.zp_1)
    return 0.0;
  // Inline function 'kotlin.math.max' call
  var b = (((f.vp_1 - max(f.xp_1) | 0) - 24 | 0) - imul_0(i, 3) | 0) / 60.0;
  var t = Math.max(0.0, b);
  return t * t * 0.55;
}
function trail($this, $receiver, who, points) {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = [0.02, 0.26];
  $receiver.setLineDash(tmp$ret$0);
  // Inline function 'nine.web.line' call
  $receiver.strokeStyle = get_TINTS().j(who);
  $receiver.lineWidth = 0.13;
  $receiver.beginPath();
  var _iterator__ex2g4s = points.g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var x = _destruct__k2r9zo.y7();
    var y = _destruct__k2r9zo.z7();
    $receiver.lineTo(get_tiles(x), get_tiles(y));
  }
  $receiver.stroke();
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$5 = [];
  $receiver.setLineDash(tmp$ret$5);
}
function clouds($this, $receiver, w, h) {
  var g = $receiver.createLinearGradient(0.0, 0.0, 0.0, h);
  g.addColorStop(0.0, '#5cb8ee');
  g.addColorStop(0.55, '#9fdcf7');
  g.addColorStop(1.0, '#dff4fb');
  $receiver.fillStyle = g;
  $receiver.fillRect(0.0, 0.0, w, h);
  var random = Random_0(4);
  var inductionVariable = 0;
  if (inductionVariable <= 2)
    do {
      var layer = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.repeat' call
      var times = 5 + imul_0(layer, 2) | 0;
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < times)
        do {
          var index = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var x = random.v8() * w;
          var y = h * (0.15 + layer * 0.3 + random.v8() * 0.25);
          var s = h * (0.05 + layer * 0.025) * (0.8 + random.v8() * 0.5);
          // Inline function 'kotlin.collections.List' call
          // Inline function 'kotlin.collections.MutableList' call
          var list = ArrayList_init_$Create$_0(6);
          // Inline function 'kotlin.repeat' call
          var inductionVariable_1 = 0;
          if (inductionVariable_1 < 6)
            do {
              var index_0 = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var tmp = (index_0 - 2.5) * s * 0.85;
              var tmp_0 = -random.v8() * s * 0.5;
              // Inline function 'kotlin.math.abs' call
              var x_0 = index_0 - 2.5;
              var tmp$ret$7 = Math.abs(x_0);
              var tmp$ret$6 = new Triple(tmp, tmp_0, s * (1 - tmp$ret$7 * 0.2));
              list.f(tmp$ret$6);
            }
             while (inductionVariable_1 < 6);
          var puffs = list;
          // Inline function 'nine.web.fill' call
          $receiver.fillStyle = 'rgba(120,170,215,.35)';
          $receiver.beginPath();
          var _iterator__ex2g4s = puffs.g();
          while (_iterator__ex2g4s.h()) {
            var _destruct__k2r9zo = _iterator__ex2g4s.i();
            var px = _destruct__k2r9zo.y7();
            var py = _destruct__k2r9zo.z7();
            var r = _destruct__k2r9zo.na();
            oval($receiver, x + px, y + py + s * 0.28, r);
          }
          $receiver.fill();
          // Inline function 'nine.web.fill' call
          $receiver.fillStyle = 'rgba(255,255,255,.95)';
          $receiver.beginPath();
          var _iterator__ex2g4s_0 = puffs.g();
          while (_iterator__ex2g4s_0.h()) {
            var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.i();
            var px_0 = _destruct__k2r9zo_0.y7();
            var py_0 = _destruct__k2r9zo_0.z7();
            var r_0 = _destruct__k2r9zo_0.na();
            oval($receiver, x + px_0, y + py_0, r_0);
          }
          $receiver.fill();
        }
         while (inductionVariable_0 < times);
    }
     while (inductionVariable <= 2);
}
function roofs($this, $receiver, m) {
  var house = houses($this, m);
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  $receiver.lineCap = 'round';
  var inductionVariable = 0;
  var last = m.eb_1;
  if (inductionVariable < last)
    do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last_0 = m.db_1;
      if (inductionVariable_0 < last_0)
        $l$loop: do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var id = roofs$h(m, house, c, r);
          if (id < 0)
            continue $l$loop;
          var _destruct__k2r9zo = get_ROOFS().j(id === 0 ? 0 : 1 + ((id - 1 | 0) % (get_ROOFS().k() - 1 | 0) | 0) | 0);
          var floor = _destruct__k2r9zo.y7();
          var front = _destruct__k2r9zo.z7();
          var x = c;
          var y = r;
          if (roofs$h(m, house, c, r + 1 | 0) < 0) {
            facade($this, $receiver, x, y + 1, front, c, !(roofs$h(m, house, c - 1 | 0, r) === id) || roofs$h(m, house, c - 1 | 0, r + 1 | 0) >= 0, !(roofs$h(m, house, c + 1 | 0, r) === id) || roofs$h(m, house, c + 1 | 0, r + 1 | 0) >= 0);
          }
          $receiver.fillStyle = floor;
          $receiver.fillRect(x - 0.01, y - 0.01, 1.02, 1.02);
          if (((c + r | 0) % 2 | 0) === 0) {
            $receiver.fillStyle = 'rgba(120,100,60,.075)';
            $receiver.fillRect(x, y, 1.0, 1.0);
          }
        }
         while (inductionVariable_0 < last_0);
    }
     while (inductionVariable < last);
  var inductionVariable_1 = 0;
  var last_1 = m.eb_1;
  if (inductionVariable_1 < last_1)
    do {
      var r_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var inductionVariable_2 = 0;
      var last_2 = m.db_1;
      if (inductionVariable_2 < last_2)
        $l$loop_0: do {
          var c_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          if (roofs$h(m, house, c_0, r_0) < 0)
            continue $l$loop_0;
          var x_0 = c_0;
          var y_0 = r_0;
          var _iterator__ex2g4s = listOf_0([to(0, -1), to(1, 0), to(0, 1), to(-1, 0)]).g();
          $l$loop_1: while (_iterator__ex2g4s.h()) {
            var _destruct__k2r9zo_0 = _iterator__ex2g4s.i();
            var dc = _destruct__k2r9zo_0.y7();
            var dr = _destruct__k2r9zo_0.z7();
            if (roofs$h(m, house, c_0 + dc | 0, r_0 + dr | 0) >= 0)
              continue $l$loop_1;
            // Inline function 'nine.web.line' call
            $receiver.strokeStyle = 'rgba(255,255,255,.85)';
            $receiver.lineWidth = 0.1;
            $receiver.beginPath();
            roofs$edge(x_0, dc, y_0, dr, $receiver, 0.08);
            $receiver.stroke();
            // Inline function 'nine.web.line' call
            $receiver.strokeStyle = '#1b2140';
            $receiver.lineWidth = 0.055;
            $receiver.beginPath();
            roofs$edge(x_0, dc, y_0, dr, $receiver, 0.0);
            $receiver.stroke();
          }
          if (m.mb(c_0, r_0) && !m.mb(c_0, r_0 + 1 | 0) && roofs$h(m, house, c_0, r_0 + 1 | 0) >= 0) {
            $receiver.fillStyle = 'rgba(27,33,64,.16)';
            $receiver.fillRect(x_0, y_0 + 1, 1.0, 0.22);
          }
          var plate = m.pb(c_0, r_0);
          if (plate >= 0) {
            var tmp2 = x_0 + 0.5;
            // Inline function 'nine.web.at' call
            var y_1 = y_0 + 0.5;
            $receiver.save();
            $receiver.translate(tmp2, y_1);
            if (!(1.0 === 1.0)) {
              $receiver.scale(1.0, 1.0);
            }
            // Inline function 'nine.web.inked' call
            $receiver.beginPath();
            box($receiver, -0.42, -0.42, 0.84, 0.84, 0.16);
            $receiver.fillStyle = '#cfd4e6';
            $receiver.fill();
            $receiver.strokeStyle = '#1b2140';
            $receiver.lineWidth = 0.05;
            $receiver.stroke();
            $receiver.restore();
          }
          var gate = m.ob(c_0, r_0);
          if (gate >= 0) {
            $receiver.fillStyle = get_PAIRS().j(gate);
            $receiver.globalAlpha = 0.25;
            $receiver.fillRect(x_0, y_0, 1.0, 1.0);
            $receiver.globalAlpha = 1.0;
          }
        }
         while (inductionVariable_2 < last_2);
    }
     while (inductionVariable_1 < last_1);
}
function facade($this, $receiver, x, y, color, col, first, last) {
  var deep = 1.7;
  $receiver.fillStyle = facade$faded($receiver, y, deep, color);
  $receiver.fillRect(x - 0.01, y, 1.02, deep);
  $receiver.fillStyle = 'rgba(27,33,64,.18)';
  $receiver.fillRect(x, y, 1.0, 0.16);
  if ((col % 2 | 0) === 0) {
    // Inline function 'nine.web.fill' call
    $receiver.fillStyle = 'rgba(255,244,200,.9)';
    $receiver.beginPath();
    box($receiver, x + 0.3, y + 0.32, 0.4, 0.5, 0.06);
    $receiver.fill();
  }
  if ((col % 2 | 0) === 0) {
    // Inline function 'nine.web.line' call
    $receiver.strokeStyle = 'rgba(27,33,64,.6)';
    $receiver.lineWidth = 0.04;
    $receiver.beginPath();
    box($receiver, x + 0.3, y + 0.32, 0.4, 0.5, 0.06);
    $receiver.stroke();
  }
  if (first || last) {
    $receiver.strokeStyle = facade$faded($receiver, y, deep, '#1b2140');
    $receiver.lineWidth = 0.055;
    $receiver.beginPath();
    if (first) {
      $receiver.moveTo(x, y);
      $receiver.lineTo(x, y + deep);
    }
    if (last) {
      $receiver.moveTo(x + 1, y);
      $receiver.lineTo(x + 1, y + deep);
    }
    $receiver.stroke();
  }
}
function houses($this, m) {
  var tmp = 0;
  var tmp_0 = imul_0(m.db_1, m.eb_1);
  var tmp_1 = new Int32Array(tmp_0);
  while (tmp < tmp_0) {
    var tmp_2 = tmp;
    tmp_1[tmp_2] = houses$roof(m, tmp_2 % m.db_1 | 0, tmp_2 / m.db_1 | 0) ? 0 : -1;
    tmp = tmp + 1 | 0;
  }
  var house = tmp_1;
  var next = 1;
  var inductionVariable = 0;
  var last = house.length - 1 | 0;
  if (inductionVariable <= last)
    $l$loop: do {
      var start = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!(house[start] === 0) || !houses$open(m, start % m.db_1 | 0, start / m.db_1 | 0))
        continue $l$loop;
      var todo = mutableListOf([start]);
      $l$loop_1: while (true) {
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!!todo.l()) {
          break $l$loop_1;
        }
        var i = removeLast(todo);
        var c = i % m.db_1 | 0;
        var r = i / m.db_1 | 0;
        if (!(house[i] === 0) || !houses$open(m, c, r))
          continue $l$loop_1;
        house[i] = next;
        if (c > 0) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = i - 1 | 0;
          todo.f(element);
        }
        if (c < (m.db_1 - 1 | 0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element_0 = i + 1 | 0;
          todo.f(element_0);
        }
        if (r > 0) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element_1 = i - m.db_1 | 0;
          todo.f(element_1);
        }
        if (r < (m.eb_1 - 1 | 0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element_2 = i + m.db_1 | 0;
          todo.f(element_2);
        }
      }
      next = next + 1 | 0;
    }
     while (inductionVariable <= last);
  return house;
}
function ground($this, $receiver, f, me, time, before) {
  before = before === VOID ? null : before;
  bridges($this, $receiver, f);
  var inductionVariable = 0;
  var last = f.up_1.eb_1;
  if (inductionVariable < last)
    do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last_0 = f.up_1.db_1;
      if (inductionVariable_0 < last_0)
        $l$loop: do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var plate = f.up_1.pb(c, r);
          if (plate < 0)
            continue $l$loop;
          var down = f.bq_1[plate];
          var tmp2 = c + 0.5;
          // Inline function 'nine.web.at' call
          var y = r + 0.5;
          $receiver.save();
          $receiver.translate(tmp2, y);
          if (!(1.0 === 1.0)) {
            $receiver.scale(1.0, 1.0);
          }
          // Inline function 'nine.web.inked' call
          var color = down ? get_PAIRS().j(plate) : '#eef1fa';
          $receiver.beginPath();
          box($receiver, -0.34, -0.34 + (down ? 0.03 : -0.05), 0.68, 0.68, 0.12);
          $receiver.fillStyle = color;
          $receiver.fill();
          $receiver.strokeStyle = '#1b2140';
          $receiver.lineWidth = 0.05;
          $receiver.stroke();
          // Inline function 'nine.web.fill' call
          $receiver.fillStyle = down ? '#fff8ea' : get_PAIRS().j(plate);
          $receiver.beginPath();
          mark($receiver, plate, 0.17);
          $receiver.fill();
          $receiver.restore();
        }
         while (inductionVariable_0 < last_0);
    }
     while (inductionVariable < last);
  var _iterator__ex2g4s = f.hq_1.g();
  $l$loop_0: while (_iterator__ex2g4s.h()) {
    var v = _iterator__ex2g4s.i();
    if (v.k() < 3)
      continue $l$loop_0;
    var o = v.j(0);
    var g = $receiver.createRadialGradient(get_tiles(o.qb_1), get_tiles(o.rb_1), 0.3, get_tiles(o.qb_1), get_tiles(o.rb_1), 6.5);
    g.addColorStop(0.0, 'rgba(255,82,71,.62)');
    g.addColorStop(1.0, 'rgba(255,82,71,.26)');
    $receiver.fillStyle = g;
    $receiver.beginPath();
    var _iterator__ex2g4s_0 = v.g();
    while (_iterator__ex2g4s_0.h()) {
      var p = _iterator__ex2g4s_0.i();
      $receiver.lineTo(get_tiles(p.qb_1), get_tiles(p.rb_1));
    }
    $receiver.closePath();
    $receiver.fill();
    $receiver.strokeStyle = 'rgba(214,40,40,.75)';
    $receiver.lineWidth = 0.045;
    $receiver.stroke();
    $receiver.save();
    $receiver.clip();
    // Inline function 'nine.web.line' call
    $receiver.strokeStyle = 'rgba(150,20,30,.28)';
    $receiver.lineWidth = 0.06;
    $receiver.beginPath();
    var d = 1.0;
    while (d < get_tiles(6656)) {
      oval($receiver, get_tiles(o.qb_1), get_tiles(o.rb_1), d);
      d = d + 0.75;
    }
    $receiver.stroke();
    $receiver.restore();
  }
  var iterator = f.up_1.gb_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    if (f.xp_1[i] >= 0) {
      glow($this, $receiver, get_tiles(l.qb_1), get_tiles(l.rb_1), 1.3);
    }
  }
  if (me >= 0) {
    reach($this, $receiver, f, me, before);
    aim($this, $receiver, f, me, time);
  }
  var tmp0_safe_receiver = getOrNull_0(f.wp_1, me);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.math.sin' call
    var x = time * 6;
    var pulse = 0.04 * Math.sin(x);
    // Inline function 'nine.web.line' call
    $receiver.strokeStyle = '#fff';
    $receiver.lineWidth = 0.16;
    $receiver.beginPath();
    oval($receiver, get_tiles(tmp0_safe_receiver.dp_1), get_tiles(tmp0_safe_receiver.ep_1), 0.54 + pulse, 0.34 + pulse);
    $receiver.stroke();
    // Inline function 'nine.web.line' call
    $receiver.strokeStyle = get_TINTS().j(me);
    $receiver.lineWidth = 0.09;
    $receiver.beginPath();
    oval($receiver, get_tiles(tmp0_safe_receiver.dp_1), get_tiles(tmp0_safe_receiver.ep_1), 0.54 + pulse, 0.34 + pulse);
    $receiver.stroke();
  }
}
function reach($this, $receiver, f, me, before) {
  var tmp0_elvis_lhs = getOrNull_0(f.wp_1, me);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var b = tmp;
  if (b.jp_1 >= 0 || b.mp_1 === 0)
    return Unit_instance;
  var r = get_tiles(1040);
  var iterator = f.up_1.gb_1.g();
  var index = 0;
  $l$loop_0: while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    if (f.xp_1[i] >= 0 || (!(before == null) && before.xp_1[i] >= 0))
      continue $l$loop_0;
    var tmp0 = get_tiles(b.dp_1 - l.qb_1 | 0);
    // Inline function 'kotlin.math.hypot' call
    var y = get_tiles((b.ep_1 - l.rb_1 | 0) + 180 | 0);
    var far = hypot(tmp0, y) / r;
    if (far > 2.4)
      continue $l$loop_0;
    $receiver.globalAlpha = coerceIn((2.4 - far) / (2.4 - 1), 0.0, 1.0) * 0.9;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = [0.02, 0.24];
    $receiver.setLineDash(tmp$ret$1);
    var _iterator__ex2g4s = listOf_0([to('#1b2140', 0.17), to('#ffd23f', 0.1)]).g();
    while (_iterator__ex2g4s.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.i();
      var color = _destruct__k2r9zo.y7();
      var width = _destruct__k2r9zo.z7();
      // Inline function 'nine.web.line' call
      $receiver.strokeStyle = color;
      $receiver.lineWidth = width;
      $receiver.beginPath();
      oval($receiver, get_tiles(l.qb_1), get_tiles(l.rb_1) - get_tiles(360) / 2, r, r + get_tiles(360) / 2);
      $receiver.stroke();
    }
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$6 = [];
    $receiver.setLineDash(tmp$ret$6);
    $receiver.globalAlpha = 1.0;
  }
}
function aim($this, $receiver, f, me, time) {
  var who = get_entries().j(me);
  var tmp;
  if (who.equals(Runner_BOLT_getInstance())) {
    var tmp0 = f.jq_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.l();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (overSky($this, f, element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    tmp = tmp$ret$0;
  } else {
    tmp = false;
  }
  if (tmp)
    return Unit_instance;
  // Inline function 'kotlin.math.sin' call
  var x = time * 9;
  $receiver.globalAlpha = 0.65 + 0.3 * Math.sin(x);
  if (who.equals(Runner_MIST_getInstance())) {
    var b = f.wp_1.j(me);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$3 = [0.2, 0.16];
    $receiver.setLineDash(tmp$ret$3);
    if ($this.wt_1) {
      var _iterator__ex2g4s_0 = listOf_0([to('#fff', 0.14), to(get_TINTS().j(me), 0.07)]).g();
      while (_iterator__ex2g4s_0.h()) {
        var _destruct__k2r9zo = _iterator__ex2g4s_0.i();
        var color = _destruct__k2r9zo.y7();
        var width = _destruct__k2r9zo.z7();
        // Inline function 'nine.web.line' call
        $receiver.strokeStyle = color;
        $receiver.lineWidth = width;
        $receiver.beginPath();
        oval($receiver, get_tiles(b.dp_1), get_tiles(b.ep_1), get_tiles(1900));
        $receiver.stroke();
      }
    }
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$8 = [];
    $receiver.setLineDash(tmp$ret$8);
  }
  if (who.equals(Runner_JIG_getInstance()) && !f.zp_1) {
    var _iterator__ex2g4s_1 = f.jq_1.g();
    while (_iterator__ex2g4s_1.h()) {
      var l = _iterator__ex2g4s_1.i();
      var tmp2 = get_tiles(l.qb_1);
      // Inline function 'nine.web.at' call
      var y = get_tiles(l.rb_1);
      $receiver.save();
      $receiver.translate(tmp2, y);
      if (!(1.0 === 1.0)) {
        $receiver.scale(1.0, 1.0);
      }
      var b_0 = f.wp_1.j(me);
      var tmp0_0 = b_0.ep_1 - l.rb_1 | 0;
      // Inline function 'kotlin.math.atan2' call
      var x_0 = b_0.dp_1 - l.qb_1 | 0;
      var tmp$ret$13 = Math.atan2(tmp0_0, x_0);
      $receiver.rotate(tmp$ret$13);
      var half = 2 * 3.141592653589793 * 60 / 1024;
      // Inline function 'nine.web.fill' call
      $receiver.fillStyle = 'rgba(236,64,150,.16)';
      $receiver.beginPath();
      $receiver.moveTo(0.0, 0.0);
      $receiver.arc(0.0, 0.0, get_tiles(6656), -half, half);
      $receiver.closePath();
      $receiver.fill();
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$16 = [0.2, 0.16];
      $receiver.setLineDash(tmp$ret$16);
      var _iterator__ex2g4s_2 = listOf_0([to('#fff', 0.12), to(get_TINTS().j(me), 0.06)]).g();
      while (_iterator__ex2g4s_2.h()) {
        var _destruct__k2r9zo_0 = _iterator__ex2g4s_2.i();
        var color_0 = _destruct__k2r9zo_0.y7();
        var width_0 = _destruct__k2r9zo_0.z7();
        // Inline function 'nine.web.line' call
        $receiver.strokeStyle = color_0;
        $receiver.lineWidth = width_0;
        $receiver.beginPath();
        $receiver.moveTo(0.0, 0.0);
        $receiver.arc(0.0, 0.0, get_tiles(6656), -half, half);
        $receiver.closePath();
        $receiver.stroke();
      }
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$21 = [];
      $receiver.setLineDash(tmp$ret$21);
      $receiver.restore();
    }
  }
  if (who.x1(Runner_MIST_getInstance()) < 0) {
    var _iterator__ex2g4s_3 = f.jq_1.g();
    while (_iterator__ex2g4s_3.h()) {
      var s = _iterator__ex2g4s_3.i();
      var tmp2_0 = get_tiles(s.qb_1);
      // Inline function 'nine.web.at' call
      var y_0 = get_tiles(s.rb_1);
      $receiver.save();
      $receiver.translate(tmp2_0, y_0);
      if (!(1.0 === 1.0)) {
        $receiver.scale(1.0, 1.0);
      }
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$26 = [0.16, 0.12];
      $receiver.setLineDash(tmp$ret$26);
      var _iterator__ex2g4s_4 = listOf_0([to('#fff', 0.15), to(get_TINTS().j(me), 0.075)]).g();
      while (_iterator__ex2g4s_4.h()) {
        var _destruct__k2r9zo_1 = _iterator__ex2g4s_4.i();
        var color_1 = _destruct__k2r9zo_1.y7();
        var width_1 = _destruct__k2r9zo_1.z7();
        // Inline function 'nine.web.line' call
        $receiver.strokeStyle = color_1;
        $receiver.lineWidth = width_1;
        $receiver.beginPath();
        if (who.equals(Runner_BOLT_getInstance())) {
          oval($receiver, 0.0, 0.0, 0.42, 0.3);
        } else {
          box($receiver, -0.43, -0.43, 0.86, 0.86, 0.1);
        }
        $receiver.stroke();
      }
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$31 = [];
      $receiver.setLineDash(tmp$ret$31);
      $receiver.restore();
    }
  }
  $receiver.globalAlpha = 1.0;
}
function overSky($this, f, to) {
  var b = last_0(f.wp_1);
  var tmp0 = numberRangeToNumber(1, 11);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var inductionVariable = tmp0.v_1;
    var last = tmp0.w_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var i = element;
        var s = new Spot(b.dp_1 + (imul_0(to.qb_1 - b.dp_1 | 0, i) / 12 | 0) | 0, b.ep_1 + (imul_0(to.rb_1 - b.ep_1 | 0, i) / 12 | 0) | 0);
        if (f.up_1.nb(s.sb(), s.tb())) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
       while (!(element === last));
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
}
function bridges($this, $receiver, f) {
  var _iterator__ex2g4s = f.gq_1.g();
  while (_iterator__ex2g4s.h()) {
    var b = _iterator__ex2g4s.i();
    var along = bridges$laid(f, b.sb(), b.tb() - 1 | 0) || bridges$laid(f, b.sb(), b.tb() + 1 | 0);
    var across = bridges$laid(f, b.sb() - 1 | 0, b.tb()) || bridges$laid(f, b.sb() + 1 | 0, b.tb());
    bridge($this, $receiver, get_tiles(b.qb_1), get_tiles(b.rb_1), !(along === across) ? along : f.up_1.nb(b.sb() - 1 | 0, b.tb()) && f.up_1.nb(b.sb() + 1 | 0, b.tb()));
  }
}
function bridge($this, $receiver, x, y, upright) {
  // Inline function 'nine.web.at' call
  $receiver.save();
  $receiver.translate(x, y);
  if (!(1.0 === 1.0)) {
    $receiver.scale(1.0, 1.0);
  }
  if (upright) {
    $receiver.rotate(3.141592653589793 / 2);
  }
  // Inline function 'nine.web.fill' call
  $receiver.fillStyle = 'rgba(27,33,64,.2)';
  $receiver.beginPath();
  box($receiver, -0.5, 0.42, 1.0, 0.12);
  $receiver.fill();
  var inductionVariable = 0;
  if (inductionVariable <= 3)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'nine.web.inked' call
      var color = (i % 2 | 0) === 0 ? '#d79a58' : '#c98a4b';
      $receiver.beginPath();
      box($receiver, -0.5 + i * 0.25, -0.4, 0.25, 0.8, 0.03);
      $receiver.fillStyle = color;
      $receiver.fill();
      $receiver.strokeStyle = '#1b2140';
      $receiver.lineWidth = 0.04;
      $receiver.stroke();
    }
     while (inductionVariable <= 3);
  // Inline function 'nine.web.line' call
  $receiver.strokeStyle = '#8b5a2b';
  $receiver.lineWidth = 0.07;
  $receiver.beginPath();
  $receiver.moveTo(-0.5, -0.3);
  $receiver.lineTo(0.5, -0.3);
  $receiver.moveTo(-0.5, 0.3);
  $receiver.lineTo(0.5, 0.3);
  $receiver.stroke();
  $receiver.restore();
  return Unit_instance;
}
function standing($this, $receiver, f, time, earlier, part) {
  earlier = earlier === VOID ? null : earlier;
  part = part === VOID ? 1.0 : part;
  var m = f.up_1;
  // Inline function 'kotlin.collections.mutableListOf' call
  var things = ArrayList_init_$Create$();
  var inductionVariable = 0;
  var last = m.eb_1;
  if (inductionVariable < last)
    do {
      var r = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last_0 = m.db_1;
      if (inductionVariable_0 < last_0)
        do {
          var c = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (m.lb(c, r) === _Char___init__impl__6a9atx(35)) {
            var tmp = r + 0.98;
            // Inline function 'kotlin.collections.plusAssign' call
            var element = to(tmp, Stage$standing$lambda($this, c, r, m));
            things.f(element);
          }
          var gate = m.ob(c, r);
          if (gate >= 0) {
            var tmp_0 = r + 0.6;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_0 = to(tmp_0, Stage$standing$lambda_0($this, c, r, gate, f, m));
            things.f(element_0);
          }
        }
         while (inductionVariable_0 < last_0);
    }
     while (inductionVariable < last);
  var iterator = m.ib_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = f.wp_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element_1 = _iterator__ex2g4s.i();
      if (element_1.jp_1 < 0) {
        destination.f(element_1);
      }
    }
    var tmp$ret$6;
    $l$block: {
      // Inline function 'kotlin.collections.maxOfOrNull' call
      var iterator_0 = destination.g();
      if (!iterator_0.h()) {
        tmp$ret$6 = null;
        break $l$block;
      }
      var maxValue = iterator_0.i().ip_1 / 18;
      while (iterator_0.h()) {
        var v = iterator_0.i().ip_1 / 18;
        // Inline function 'kotlin.comparisons.maxOf' call
        var a = maxValue;
        maxValue = Math.max(a, v);
      }
      tmp$ret$6 = maxValue;
    }
    var tmp0_elvis_lhs = tmp$ret$6;
    var alarm = tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
    var tmp_1 = get_tiles(l.ub_1.rb_1) + 0.45;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_2 = to(tmp_1, Stage$standing$lambda_1(l, f, i, alarm, time));
    things.f(element_2);
  }
  var iterator_1 = m.gb_1.g();
  var index_0 = 0;
  while (iterator_1.h()) {
    var i_0 = index_0;
    index_0 = index_0 + 1 | 0;
    var l_0 = iterator_1.i();
    var tmp_2;
    if (f.xp_1[i_0] < 0) {
      tmp_2 = 0.0;
    } else {
      // Inline function 'kotlin.math.max' call
      var b = 1 - (f.vp_1 - f.xp_1[i_0] | 0) / 16.0;
      tmp_2 = Math.max(0.0, b);
    }
    var fresh = tmp_2;
    var up = rise($this, f, i_0);
    if (up > 0) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_3 = to(99.0, Stage$standing$lambda_2(l_0, time, i_0, up, f));
      things.f(element_3);
    } else {
      var tmp_3 = get_tiles(l_0.qb_1);
      var tmp_4 = get_tiles(l_0.rb_1) + 0.2;
      standing$put(things, tmp_3, tmp_4, Stage$standing$lambda_3(f, i_0, time, fresh));
    }
  }
  var _iterator__ex2g4s_0 = f.fq_1.g();
  while (_iterator__ex2g4s_0.h()) {
    var w = _iterator__ex2g4s_0.i();
    var tmp_5 = get_tiles(w.qb_1);
    var tmp_6 = get_tiles(w.rb_1) + 0.2;
    standing$put(things, tmp_5, tmp_6, Stage$standing$lambda_4);
  }
  var _iterator__ex2g4s_1 = f.eq_1.g();
  while (_iterator__ex2g4s_1.h()) {
    var d = _iterator__ex2g4s_1.i();
    var tmp_7 = get_tiles(d.rp_1) + 0.5;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_4 = to(tmp_7, Stage$standing$lambda_5(d, time));
    things.f(element_4);
  }
  var _iterator__ex2g4s_2 = f.wp_1.g();
  while (_iterator__ex2g4s_2.h()) {
    var b_0 = _iterator__ex2g4s_2.i();
    var tmp2_safe_receiver = earlier == null ? null : earlier.wp_1;
    var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.j(b_0.cp_1);
    var tmp_8 = way($this, tmp3_safe_receiver == null ? null : tmp3_safe_receiver.dp_1, b_0.dp_1, part);
    var tmp5_safe_receiver = earlier == null ? null : earlier.wp_1;
    var tmp6_safe_receiver = tmp5_safe_receiver == null ? null : tmp5_safe_receiver.j(b_0.cp_1);
    var tmp_9 = way($this, tmp6_safe_receiver == null ? null : tmp6_safe_receiver.ep_1, b_0.ep_1, part) + 0.22;
    standing$put(things, tmp_8, tmp_9, Stage$standing$lambda_6(b_0, f, $this));
  }
  // Inline function 'kotlin.collections.sortBy' call
  if (things.k() > 1) {
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_10 = Stage$standing$lambda_7;
    var tmp$ret$15 = new sam$kotlin_Comparator$0_2(tmp_10);
    sortWith_0(things, tmp$ret$15);
  }
  var _iterator__ex2g4s_3 = things.g();
  while (_iterator__ex2g4s_3.h()) {
    var draw = _iterator__ex2g4s_3.i().z7();
    draw($receiver);
  }
}
function hidden($this, $receiver, f, b) {
  $receiver.globalAlpha = 0.6;
  var iterator = f.up_1.gb_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    if (f.xp_1[i] < 0 && hidden$foggy(f, l.qb_1, l.rb_1)) {
      var tmp2 = get_tiles(l.qb_1);
      // Inline function 'nine.web.at' call
      var y = get_tiles(l.rb_1) + 0.2;
      $receiver.save();
      $receiver.translate(tmp2, y);
      if (!(1.3 === 1.0)) {
        $receiver.scale(1.3, 1.3);
      }
      lantern($receiver, -1, f.aq_1[i], 0.0, 0.0);
      $receiver.restore();
    }
  }
  $receiver.globalAlpha = 1.0;
  if (b.jp_1 >= 0 || !hidden$foggy(f, b.dp_1, b.ep_1))
    return Unit_instance;
  $receiver.globalAlpha = 0.6;
  var tmp2_0 = get_tiles(b.dp_1);
  // Inline function 'nine.web.at' call
  var y_0 = get_tiles(b.ep_1) + 0.22;
  $receiver.save();
  $receiver.translate(tmp2_0, y_0);
  if (!(1.3 === 1.0)) {
    $receiver.scale(1.3, 1.3);
  }
  var tmp = f.vp_1 * 0.34 + b.cp_1;
  var tmp_0;
  if (b.hp_1 > 0) {
    // Inline function 'kotlin.math.sin' call
    var x = 3.141592653589793 * b.hp_1 / 20;
    tmp_0 = Math.sin(x) * 0.8;
  } else {
    tmp_0 = 0.0;
  }
  runner($receiver, b.cp_1, b.fp_1, tmp, b.gp_1, tmp_0);
  $receiver.restore();
  $receiver.globalAlpha = 1.0;
}
function way($this, from, to, part) {
  var tmp = from == null ? to : from;
  return (tmp + (to - (from == null ? to : from) | 0) * part) / 1024;
}
function alarm($this, $receiver, full) {
  // Inline function 'nine.web.inked' call
  $receiver.beginPath();
  oval($receiver, 0.0, 0.0, 0.2);
  $receiver.fillStyle = '#fff';
  $receiver.fill();
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.05;
  $receiver.stroke();
  // Inline function 'nine.web.fill' call
  $receiver.fillStyle = '#ff5247';
  $receiver.beginPath();
  $receiver.moveTo(0.0, 0.0);
  $receiver.arc(0.0, 0.0, 0.17, -3.141592653589793 / 2, -3.141592653589793 / 2 + 2 * 3.141592653589793 * full);
  $receiver.closePath();
  $receiver.fill();
}
function hedge($this, $receiver, c, r, m) {
  var x = c;
  var y = r;
  var w = m.lb(c - 1 | 0, r) === _Char___init__impl__6a9atx(35);
  var e = m.lb(c + 1 | 0, r) === _Char___init__impl__6a9atx(35);
  var n = m.lb(c, r - 1 | 0) === _Char___init__impl__6a9atx(35);
  var s = m.lb(c, r + 1 | 0) === _Char___init__impl__6a9atx(35);
  if (!s) {
    $receiver.fillStyle = '#2f7d57';
    $receiver.fillRect(x - 0.01, y + 1 - 0.42, 1.02, 0.42);
    // Inline function 'nine.web.fill' call
    $receiver.fillStyle = '#276b4a';
    $receiver.beginPath();
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        oval($receiver, x + 0.28 + i * 0.5, y + 1 - 0.42 * 0.45, 0.09, 0.06);
      }
       while (inductionVariable <= 1);
    $receiver.fill();
  }
  $receiver.fillStyle = '#58b87a';
  $receiver.fillRect(x - 0.01, y - 0.42 - 0.01, 1.02, 1.02);
  // Inline function 'nine.web.fill' call
  $receiver.fillStyle = '#6fcb8c';
  $receiver.beginPath();
  oval($receiver, x + 0.3, y - 0.42 + 0.32, 0.13, 0.09);
  oval($receiver, x + 0.72, y - 0.42 + 0.66, 0.11, 0.08);
  $receiver.fill();
  // Inline function 'nine.web.line' call
  $receiver.strokeStyle = '#1b2140';
  $receiver.lineWidth = 0.055;
  $receiver.beginPath();
  if (!n) {
    seg($this, $receiver, x, y - 0.42, x + 1, y - 0.42);
  }
  if (!w) {
    seg($this, $receiver, x, y - 0.42, x, y + (s ? 1 - 0.42 : 1.0));
  }
  if (!e) {
    seg($this, $receiver, x + 1, y - 0.42, x + 1, y + (s ? 1 - 0.42 : 1.0));
  }
  if (!s) {
    seg($this, $receiver, x, y + 1, x + 1, y + 1);
  }
  $receiver.stroke();
  if (!s) {
    // Inline function 'nine.web.line' call
    $receiver.strokeStyle = 'rgba(27,33,64,.45)';
    $receiver.lineWidth = 0.035;
    $receiver.beginPath();
    seg($this, $receiver, x, y + 1 - 0.42, x + 1, y + 1 - 0.42);
    $receiver.stroke();
  }
}
function seg($this, $receiver, x1, y1, x2, y2) {
  $receiver.moveTo(x1, y1);
  $receiver.lineTo(x2, y2);
}
function gate($this, $receiver, c, r, pair, open, m) {
  var tmp2 = c + 0.5;
  // Inline function 'nine.web.at' call
  var y = r + 0.5;
  $receiver.save();
  $receiver.translate(tmp2, y);
  if (!(1.0 === 1.0)) {
    $receiver.scale(1.0, 1.0);
  }
  $l$block: {
    var upright = m.mb(c, r - 1 | 0) || m.mb(c, r + 1 | 0) || m.nb(c, r - 1 | 0) || m.ob(c, r - 1 | 0) >= 0;
    if (open) {
      $receiver.globalAlpha = 0.4;
      // Inline function 'nine.web.line' call
      $receiver.strokeStyle = get_PAIRS().j(pair);
      $receiver.lineWidth = 0.07;
      $receiver.beginPath();
      if (upright) {
        seg($this, $receiver, 0.0, -0.35, 0.0, 0.35);
      } else {
        seg($this, $receiver, -0.35, 0.0, 0.35, 0.0);
      }
      $receiver.stroke();
      $receiver.globalAlpha = 1.0;
      // Inline function 'kotlin.intArrayOf' call
      var indexedObject = new Int32Array([-1, 1]);
      var inductionVariable = 0;
      var last = indexedObject.length;
      while (inductionVariable < last) {
        var side = indexedObject[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'nine.web.inked' call
        var color = get_PAIRS().j(pair);
        $receiver.beginPath();
        if (upright) {
          box($receiver, -0.13, side * 0.46 - 0.12, 0.26, 0.22, 0.05);
        } else {
          box($receiver, side * 0.46 - 0.11, -0.14, 0.22, 0.26, 0.05);
        }
        $receiver.fillStyle = color;
        $receiver.fill();
        $receiver.strokeStyle = '#1b2140';
        $receiver.lineWidth = 0.045;
        $receiver.stroke();
      }
      break $l$block;
    }
    if (upright) {
      // Inline function 'nine.web.inked' call
      var color_0 = get_PAIRS().j(pair);
      $receiver.beginPath();
      box($receiver, -0.16, -0.5 - 0.42, 0.32, 1.0 + 0.42, 0.06);
      $receiver.fillStyle = color_0;
      $receiver.fill();
      $receiver.strokeStyle = '#1b2140';
      $receiver.lineWidth = 0.05;
      $receiver.stroke();
      // Inline function 'nine.web.fill' call
      $receiver.fillStyle = 'rgba(255,255,255,.25)';
      $receiver.beginPath();
      box($receiver, -0.13, -0.47 - 0.42, 0.26, 0.98, 0.05);
      $receiver.fill();
    } else {
      // Inline function 'nine.web.inked' call
      var color_1 = get_PAIRS().j(pair);
      $receiver.beginPath();
      box($receiver, -0.5, -0.16 - 0.42, 1.0, 0.32 + 0.42, 0.06);
      $receiver.fillStyle = color_1;
      $receiver.fill();
      $receiver.strokeStyle = '#1b2140';
      $receiver.lineWidth = 0.05;
      $receiver.stroke();
      // Inline function 'nine.web.fill' call
      $receiver.fillStyle = 'rgba(255,255,255,.25)';
      $receiver.beginPath();
      box($receiver, -0.47, -0.13 - 0.42, 0.94, 0.2, 0.05);
      $receiver.fill();
    }
    // Inline function 'nine.web.at' call
    var y_0 = -0.1;
    $receiver.save();
    $receiver.translate(0.0, y_0);
    if (!(1.0 === 1.0)) {
      $receiver.scale(1.0, 1.0);
    }
    // Inline function 'nine.web.inked' call
    $receiver.beginPath();
    mark($receiver, pair, 0.15);
    $receiver.fillStyle = '#fff8ea';
    $receiver.fill();
    $receiver.strokeStyle = '#1b2140';
    $receiver.lineWidth = 0.045;
    $receiver.stroke();
    $receiver.restore();
  }
  $receiver.restore();
  return Unit_instance;
}
function fogs($this, $receiver, f, time) {
  var _iterator__ex2g4s = f.dq_1.g();
  while (_iterator__ex2g4s.h()) {
    var p = _iterator__ex2g4s.i();
    // Inline function 'kotlin.math.min' call
    var b = p.sp_1 / 10.0;
    var tmp = Math.min(1.0, b);
    // Inline function 'kotlin.math.min' call
    var b_0 = p.tp_1 / 20.0;
    var grow = tmp * Math.min(1.0, b_0);
    var r = get_tiles(1900) * grow;
    $receiver.globalAlpha = 0.72 * grow;
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var shade = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'nine.web.fill' call
        $receiver.fillStyle = shade === 0 ? '#b9a4dd' : '#f1eafc';
        $receiver.beginPath();
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 11)
          do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp_0 = k * 2.4;
            // Inline function 'kotlin.math.sin' call
            var x = time * 0.7 + k;
            var a = tmp_0 + Math.sin(x) * 0.12;
            var d = r * (0.25 + 0.55 * (k % 4 | 0) / 3);
            var tmp_1 = get_tiles(p.qp_1);
            // Inline function 'kotlin.math.cos' call
            var tmp_2 = tmp_1 + Math.cos(a) * d;
            var tmp_3 = get_tiles(p.rp_1);
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$6 = Math.sin(a);
            oval($receiver, tmp_2, tmp_3 + tmp$ret$6 * d * 0.9 - 0.12 * shade, r * 0.36);
          }
           while (inductionVariable_0 < 11);
        $receiver.fill();
      }
       while (inductionVariable <= 1);
    $receiver.globalAlpha = 1.0;
    var tmp2 = get_tiles(p.qp_1);
    // Inline function 'nine.web.at' call
    var y = get_tiles(p.rp_1);
    $receiver.save();
    $receiver.translate(tmp2, y);
    if (!(1.0 === 1.0)) {
      $receiver.scale(1.0, 1.0);
    }
    dial($this, $receiver, p.tp_1 / 240, get_TINTS().j(Runner_MIST_getInstance().w1_1), time);
    $receiver.restore();
  }
  var _iterator__ex2g4s_0 = f.eq_1.g();
  while (_iterator__ex2g4s_0.h()) {
    var d_0 = _iterator__ex2g4s_0.i();
    var tmp2_0 = get_tiles(d_0.qp_1);
    // Inline function 'nine.web.at' call
    var y_0 = get_tiles(d_0.rp_1) - 1.15;
    $receiver.save();
    $receiver.translate(tmp2_0, y_0);
    if (!(1.0 === 1.0)) {
      $receiver.scale(1.0, 1.0);
    }
    dial($this, $receiver, d_0.tp_1 / 240, get_TINTS().j(Runner_JIG_getInstance().w1_1), time);
    $receiver.restore();
  }
}
function sam$kotlin_Comparator$0_2(function_0) {
  this.hv_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_2).l7 = function (a, b) {
  return this.hv_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
  return this.l7(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).f2 = function () {
  return this.hv_1;
};
protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.f2(), other.f2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
  return hashCode_0(this.f2());
};
function Stage$nope$lambda($f) {
  return function (c, r) {
    return $f.up_1.pb(c, r) >= 0;
  };
}
function Stage$nope$lambda_0($f) {
  return function (c, r) {
    return $f.up_1.nb(c, r);
  };
}
function worth$near($b, x, y, reach) {
  var tmp0 = x - $b.dp_1 | 0;
  // Inline function 'kotlin.math.hypot' call
  var y_0 = y - $b.ep_1 | 0;
  return hypot(tmp0, y_0) < reach;
}
function worth$danger($f, $game, $b, reach) {
  var tmp;
  var tmp0 = $f.wp_1;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp_0;
    if (isInterface(tmp0, Collection)) {
      tmp_0 = tmp0.l();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.jp_1 < 0 && element.ip_1 > 0 && worth$near($b, element.dp_1, element.ep_1, reach)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  if (tmp$ret$0) {
    tmp = true;
  } else {
    // Inline function 'kotlin.collections.orEmpty' call
    var tmp0_elvis_lhs = $game == null ? null : $game.ii_1;
    var tmp0_0 = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
    var tmp$ret$3;
    $l$block_2: {
      // Inline function 'kotlin.collections.any' call
      var tmp_1;
      if (isInterface(tmp0_0, Collection)) {
        tmp_1 = tmp0_0.l();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$3 = false;
        break $l$block_2;
      }
      var _iterator__ex2g4s_0 = tmp0_0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        var tmp_2;
        var tmp_3;
        if (!(element_0.cp_1 === $b.cp_1) && $f.wp_1.j(element_0.cp_1).jp_1 < 0) {
          var containsArg = element_0.jp_1 - $f.vp_1 | 0;
          tmp_3 = 0 <= containsArg ? containsArg <= 170 : false;
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp_2 = worth$near($b, element_0.dp_1, element_0.ep_1, reach);
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp$ret$3 = true;
          break $l$block_2;
        }
      }
      tmp$ret$3 = false;
    }
    tmp = tmp$ret$3;
  }
  return tmp;
}
function pairs$label$free(low, $y, $m, $x, dx, dy) {
  var tmp;
  var tmp_0;
  var tmp_1;
  var containsUpper = low + 0.3;
  var containsArg = $y + dy;
  if (0.4 <= containsArg ? containsArg <= containsUpper : false) {
    var containsUpper_0 = $m.db_1 - 0.8;
    var containsArg_0 = $x + dx;
    tmp_1 = 0.8 <= containsArg_0 ? containsArg_0 <= containsUpper_0 : false;
  } else {
    tmp_1 = false;
  }
  if (tmp_1) {
    var tmp0 = $m.gb_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp_2;
      if (isInterface(tmp0, Collection)) {
        tmp_2 = tmp0.l();
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        var tmp_3;
        // Inline function 'kotlin.math.abs' call
        var x = get_tiles(element.qb_1) - $x - dx;
        if (Math.abs(x) < 1.3) {
          var containsLower = -0.7;
          var containsArg_1 = get_tiles(element.rb_1) - $y - dy;
          tmp_3 = containsLower <= containsArg_1 ? containsArg_1 <= 2.0 : false;
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    tmp_0 = tmp$ret$0;
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    var tmp0_0 = $m.ib_1;
    var tmp$ret$3;
    $l$block_2: {
      // Inline function 'kotlin.collections.none' call
      var tmp_4;
      if (isInterface(tmp0_0, Collection)) {
        tmp_4 = tmp0_0.l();
      } else {
        tmp_4 = false;
      }
      if (tmp_4) {
        tmp$ret$3 = true;
        break $l$block_2;
      }
      var _iterator__ex2g4s_0 = tmp0_0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        var tmp_5;
        // Inline function 'kotlin.math.abs' call
        var x_0 = get_tiles(element_0.ub_1.qb_1) - $x - dx;
        if (Math.abs(x_0) < 1.6) {
          var containsLower_0 = -0.8;
          var containsArg_2 = get_tiles(element_0.ub_1.rb_1) - $y - dy;
          tmp_5 = containsLower_0 <= containsArg_2 ? containsArg_2 <= 1.6 : false;
        } else {
          tmp_5 = false;
        }
        if (tmp_5) {
          tmp$ret$3 = false;
          break $l$block_2;
        }
      }
      tmp$ret$3 = true;
    }
    tmp = tmp$ret$3;
  } else {
    tmp = false;
  }
  return tmp;
}
function pairs$all($m, k, at) {
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = until(0, $m.eb_1);
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var inductionVariable = tmp0.v_1;
  var last = tmp0.w_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var r = element;
      // Inline function 'kotlin.collections.filter' call
      var tmp0_0 = until(0, $m.db_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination_0 = ArrayList_init_$Create$();
      var inductionVariable_0 = tmp0_0.v_1;
      var last_0 = tmp0_0.w_1;
      if (inductionVariable_0 <= last_0)
        do {
          var element_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (at(element_0, r) === k) {
            destination_0.f(element_0);
          }
        }
         while (!(element_0 === last_0));
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
      var _iterator__ex2g4s = destination_0.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        var tmp$ret$8 = to(item + 0.5, r + 0.5);
        destination_1.f(tmp$ret$8);
      }
      var list = destination_1;
      addAll(destination, list);
    }
     while (!(element === last));
  return destination;
}
function GameMap$plateAt$ref(p0) {
  return constructCallableReference(function (p0_0, p1) {
    return p0.pb(p0_0, p1);
  }, 2, 0, 3, 'plateAt', [p0]);
}
function GameMap$gateAt$ref(p0) {
  return constructCallableReference(function (p0_0, p1) {
    return p0.ob(p0_0, p1);
  }, 2, 0, 4, 'gateAt', [p0]);
}
function pairs$label(low, this$0, $this_pairs, labels, $m, x, y, text) {
  var tmp0 = listOf_0([to(0.0, 0.9), to(0.0, -1.0), to(-1.7, 0.0), to(1.7, 0.0)]);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (pairs$label$free(low, y, $m, x, element.e8_1, element.f8_1)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  var _destruct__k2r9zo = tmp0_elvis_lhs == null ? to(0.0, y > low ? -1.0 : 0.9) : tmp0_elvis_lhs;
  var dx = _destruct__k2r9zo.y7();
  var dy = _destruct__k2r9zo.z7();
  pill(this$0, $this_pairs, x + dx, y + dy, text, '#fff8ea', '#1b2140');
  // Inline function 'kotlin.collections.plusAssign' call
  var element_0 = to(x + dx, y + dy);
  labels.f(element_0);
}
function warning$covers(taken, w, h, thumb, x, y) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.count' call
    var tmp;
    if (isInterface(taken, Collection)) {
      tmp = taken.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = 0;
      break $l$block;
    }
    var count = 0;
    var _iterator__ex2g4s = taken.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tx = element.y7();
      var ty = element.z7();
      var tmp_0;
      // Inline function 'kotlin.math.abs' call
      var x_0 = tx - x;
      if (Math.abs(x_0) < w / 2 + 0.5) {
        // Inline function 'kotlin.math.abs' call
        var x_1 = ty - y;
        tmp_0 = Math.abs(x_1) < h / 2 + 0.6;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        count = count + 1 | 0;
        checkCountOverflow(count);
      }
    }
    tmp$ret$0 = count;
  }
  var tmp_1 = tmp$ret$0;
  var tmp_2;
  var tmp_3;
  var tmp_4;
  if (!(thumb == null)) {
    // Inline function 'kotlin.math.abs' call
    var x_2 = thumb.e8_1 - x;
    tmp_4 = Math.abs(x_2) < w / 2 + 1.5;
  } else {
    tmp_4 = false;
  }
  if (tmp_4) {
    // Inline function 'kotlin.math.abs' call
    var x_3 = thumb.f8_1 - y;
    tmp_3 = Math.abs(x_3) < h / 2 + 1.5;
  } else {
    tmp_3 = false;
  }
  if (tmp_3) {
    tmp_2 = 3;
  } else {
    tmp_2 = 0;
  }
  return tmp_1 + tmp_2 | 0;
}
function warning$far($m, x, y) {
  // Inline function 'kotlin.collections.minOf' call
  var iterator = $m.ib_1.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var it = iterator.i();
  var tmp0 = get_tiles(it.ub_1.qb_1) - x;
  // Inline function 'kotlin.math.hypot' call
  var y_0 = get_tiles(it.ub_1.rb_1) - y;
  var minValue = hypot(tmp0, y_0);
  while (iterator.h()) {
    var it_0 = iterator.i();
    var tmp0_0 = get_tiles(it_0.ub_1.qb_1) - x;
    // Inline function 'kotlin.math.hypot' call
    var y_1 = get_tiles(it_0.ub_1.rb_1) - y;
    var v = hypot(tmp0_0, y_1);
    // Inline function 'kotlin.comparisons.minOf' call
    var a = minValue;
    minValue = Math.min(a, v);
  }
  return minValue;
}
function warning$steps(size, half) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = numberRangeToNumber(0, numberToInt((size - 2 * half) * 4));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v_1;
  var last = this_0.w_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$2 = half + item / 4.0;
      destination.f(tmp$ret$2);
    }
     while (!(item === last));
  return destination;
}
function roofs$h($m, house, c, r) {
  return (0 <= c ? c < $m.db_1 : false) && (0 <= r ? r < $m.eb_1 : false) ? house[imul_0(r, $m.db_1) + c | 0] : -1;
}
function roofs$edge(x, dc, y, dr, $this_roofs, inset) {
  var ex = x + 0.5 + dc * (0.5 - inset);
  var ey = y + 0.5 + dr * (0.5 - inset);
  $this_roofs.moveTo(ex - dr * 0.5, ey - dc * 0.5);
  $this_roofs.lineTo(ex + dr * 0.5, ey + dc * 0.5);
}
function facade$faded($this_facade, $y, deep, c) {
  // Inline function 'kotlin.apply' call
  var this_0 = $this_facade.createLinearGradient(0.0, $y, 0.0, $y + deep);
  this_0.addColorStop(0.0, c);
  this_0.addColorStop(0.45, c);
  this_0.addColorStop(1.0, c + '00');
  return this_0;
}
function houses$roof($m, c, r) {
  return !$m.nb(c, r);
}
function houses$open($m, c, r) {
  var tmp;
  if (houses$roof($m, c, r)) {
    var tmp0 = numberRangeToNumber(0, 1);
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.l();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = false;
        break $l$block_2;
      }
      var inductionVariable = tmp0.v_1;
      var last = tmp0.w_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var dr = element;
          var tmp0_0 = numberRangeToNumber(0, 1);
          var tmp$ret$2;
          $l$block_1: {
            // Inline function 'kotlin.collections.any' call
            var tmp_1;
            if (isInterface(tmp0_0, Collection)) {
              tmp_1 = tmp0_0.l();
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              tmp$ret$2 = false;
              break $l$block_1;
            }
            var inductionVariable_0 = tmp0_0.v_1;
            var last_0 = tmp0_0.w_1;
            if (inductionVariable_0 <= last_0)
              do {
                var element_0 = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                var dc = element_0;
                if (houses$roof($m, c - dc | 0, r - dr | 0) && houses$roof($m, (c - dc | 0) + 1 | 0, r - dr | 0) && houses$roof($m, c - dc | 0, (r - dr | 0) + 1 | 0) && houses$roof($m, (c - dc | 0) + 1 | 0, (r - dr | 0) + 1 | 0)) {
                  tmp$ret$2 = true;
                  break $l$block_1;
                }
              }
               while (!(element_0 === last_0));
            tmp$ret$2 = false;
          }
          if (tmp$ret$2) {
            tmp$ret$0 = true;
            break $l$block_2;
          }
        }
         while (!(element === last));
      tmp$ret$0 = false;
    }
    tmp = tmp$ret$0;
  } else {
    tmp = false;
  }
  return tmp;
}
function bridges$laid($f, col, row) {
  var tmp0 = $f.gq_1;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.sb() === col && element.tb() === row) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
}
function Stage$standing$put$lambda($x, $y, $draw) {
  return function ($this$to) {
    var tmp2 = $x;
    // Inline function 'nine.web.at' call
    var y = $y;
    $this$to.save();
    $this$to.translate(tmp2, y);
    if (!(1.0 === 1.0)) {
      $this$to.scale(1.0, 1.0);
    }
    $draw($this$to);
    $this$to.restore();
    return Unit_instance;
  };
}
function standing$put(things, x, y, draw) {
  // Inline function 'kotlin.collections.plusAssign' call
  var element = to(y, Stage$standing$put$lambda(x, y, draw));
  things.f(element);
}
function Stage$standing$lambda(this$0, $c, $r, $m) {
  return function ($this$to) {
    hedge(this$0, $this$to, $c, $r, $m);
    return Unit_instance;
  };
}
function Stage$standing$lambda_0(this$0, $c, $r, $gate, $f, $m) {
  return function ($this$to) {
    gate(this$0, $this$to, $c, $r, $gate, $f.bq_1[$gate], $m);
    return Unit_instance;
  };
}
function Stage$standing$lambda_1($l, $f, $i, $alarm, $time) {
  return function ($this$to) {
    var tmp2 = get_tiles($l.ub_1.qb_1);
    // Inline function 'nine.web.at' call
    var y = get_tiles($l.ub_1.rb_1) + 0.15;
    $this$to.save();
    $this$to.translate(tmp2, y);
    if (!(1.0 === 1.0)) {
      $this$to.scale(1.0, 1.0);
    }
    // Inline function 'nine.web.at' call
    $this$to.save();
    $this$to.translate(0.0, 0.0);
    if (!(1.15 === 1.0)) {
      $this$to.scale(1.15, 1.15);
    }
    owl($this$to, $f.cq_1[$i], $alarm, $f.zp_1, $time);
    $this$to.restore();
    $this$to.restore();
    return Unit_instance;
  };
}
function Stage$standing$lambda_2($l, $time, $i, $up, $f) {
  return function ($this$to) {
    var tmp = get_tiles($l.qb_1);
    // Inline function 'kotlin.math.sin' call
    var x = $time + $i;
    var tmp2 = tmp + Math.sin(x) * $up * 0.05;
    // Inline function 'nine.web.at' call
    var y = get_tiles($l.rb_1) + 0.2 - $up;
    $this$to.save();
    $this$to.translate(tmp2, y);
    if (!(1.3 === 1.0)) {
      $this$to.scale(1.3, 1.3);
    }
    lantern($this$to, $f.yp_1[$i], false, $time + $i, 0.0, true);
    $this$to.restore();
    return Unit_instance;
  };
}
function Stage$standing$lambda_3($f, $i, $time, $fresh) {
  return function ($this$put) {
    // Inline function 'nine.web.at' call
    $this$put.save();
    $this$put.translate(0.0, 0.0);
    if (!(1.3 === 1.0)) {
      $this$put.scale(1.3, 1.3);
    }
    lantern($this$put, $f.yp_1[$i], $f.aq_1[$i], $time + $i, $fresh);
    $this$put.restore();
    return Unit_instance;
  };
}
function Stage$standing$lambda_4($this$put) {
  weight($this$put);
  return Unit_instance;
}
function Stage$standing$lambda_5($d, $time) {
  return function ($this$to) {
    var tmp2 = get_tiles($d.qp_1);
    // Inline function 'nine.web.at' call
    var y = get_tiles($d.rp_1) + 0.2;
    $this$to.save();
    $this$to.translate(tmp2, y);
    if (!(1.0 === 1.0)) {
      $this$to.scale(1.0, 1.0);
    }
    // Inline function 'nine.web.at' call
    $this$to.save();
    $this$to.translate(0.0, 0.0);
    if (!(1.3 === 1.0)) {
      $this$to.scale(1.3, 1.3);
    }
    decoy($this$to, $time, $d.tp_1 / 60.0);
    $this$to.restore();
    $this$to.restore();
    return Unit_instance;
  };
}
function Stage$standing$lambda_6($b, $f, this$0) {
  return function ($this$put) {
    var out = $b.jp_1 >= 0;
    var tmp;
    if ($b.hp_1 > 0) {
      // Inline function 'kotlin.math.sin' call
      var x = 3.141592653589793 * $b.hp_1 / 20;
      tmp = Math.sin(x) * 0.8;
    } else if ($f.zp_1 && !$b.gp_1) {
      // Inline function 'kotlin.math.sin' call
      var x_0 = $f.vp_1 * 0.12 + $b.cp_1;
      // Inline function 'kotlin.math.abs' call
      var x_1 = Math.sin(x_0);
      tmp = Math.abs(x_1) * 0.3;
    } else {
      tmp = 0.0;
    }
    var air = tmp;
    var tmp_0;
    if (out) {
      $this$put.globalAlpha = 0.38;
      tmp_0 = Unit_instance;
    }
    // Inline function 'nine.web.at' call
    $this$put.save();
    $this$put.translate(0.0, 0.0);
    if (!(1.3 === 1.0)) {
      $this$put.scale(1.3, 1.3);
    }
    runner($this$put, $b.cp_1, $b.fp_1, $f.vp_1 * 0.34 + $b.cp_1, $b.gp_1, air);
    $this$put.restore();
    $this$put.globalAlpha = 1.0;
    var tmp_1;
    if (!out && $b.ip_1 > 0) {
      // Inline function 'nine.web.at' call
      var y = -1.45;
      $this$put.save();
      $this$put.translate(0.0, y);
      if (!(1.0 === 1.0)) {
        $this$put.scale(1.0, 1.0);
      }
      alarm(this$0, $this$put, $b.ip_1 / 18);
      $this$put.restore();
      tmp_1 = Unit_instance;
    }
    return Unit_instance;
  };
}
function Stage$standing$lambda_7(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a.e8_1;
  var tmp$ret$2 = b.e8_1;
  return compareValues(tmp, tmp$ret$2);
}
function hidden$foggy($f, x, y) {
  var tmp0 = $f.dq_1;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp0_0 = element.qp_1 - x | 0;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = element.rp_1 - y | 0;
      if (hypot(tmp0_0, y_0) < 2412) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
}
function Stage(canvas_0, room) {
  this.lt_1 = canvas_0;
  this.mt_1 = room;
  this.nt_1 = pen(this.lt_1);
  this.ot_1 = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.pt_1 = null;
  this.qt_1 = canvas(1, 1);
  this.rt_1 = canvas(1, 1);
  this.st_1 = 0.0;
  this.tt_1 = 0.0;
  this.ut_1 = 0.0;
  this.vt_1 = 0.0;
  this.wt_1 = false;
  this.xt_1 = false;
  this.yt_1 = 1.0;
  this.zt_1 = 1.0;
  this.au_1 = null;
}
protoOf(Stage).xu = function (f, me, time, game, key, names_0, earlier, part, moment) {
  var ready = equals(game == null ? null : game.bi_1, Phase_READY_getInstance());
  var b = getOrNull_0(f.wp_1, me);
  var tmp = this;
  var tmp_0;
  var tmp_1;
  if (!(b == null) && b.jp_1 < 0 && b.lp_1 > 0) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    tmp_1 = !f.jq_1.l();
  } else {
    tmp_1 = false;
  }
  if (tmp_1) {
    tmp_0 = !f.zp_1 || b.cp_1 < Runner_MIST_getInstance().w1_1;
  } else {
    tmp_0 = false;
  }
  tmp.xt_1 = tmp_0;
  this.wt_1 = (this.xt_1 && worth(this, f, ensureNotNull(b), game));
  fit(this, f.up_1);
  // Inline function 'kotlin.takeIf' call
  var tmp_2;
  if (!(earlier == null)) {
    tmp_2 = moment;
  } else {
    tmp_2 = null;
  }
  var tmp$ret$1 = tmp_2;
  lens(this, tmp$ret$1);
  this.nt_1.drawImage(this.rt_1, 0.0, 0.0, this.lt_1.width, this.lt_1.height);
  this.nt_1.drawImage(this.qt_1, 0.0, 0.0);
  var tmp0 = this.nt_1;
  var tmp2 = this.tt_1;
  var tmp4 = this.ut_1;
  // Inline function 'nine.web.at' call
  var scale = this.st_1;
  tmp0.save();
  tmp0.translate(tmp2, tmp4);
  if (!(scale === 1.0)) {
    tmp0.scale(scale, scale);
  }
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  tmp0.lineCap = 'round';
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  tmp0.lineJoin = 'round';
  if (ready) {
    var iterator = game.hi_1.g();
    var index = 0;
    while (iterator.h()) {
      var who = index;
      index = index + 1 | 0;
      var trail_0 = iterator.i();
      trail(this, tmp0, who, trail_0);
    }
  }
  ground(this, tmp0, f, me, time, game == null ? null : game.ji_1);
  standing(this, tmp0, f, time, earlier, part);
  fogs(this, tmp0, f, time);
  if (!(b == null)) {
    hidden(this, tmp0, f, b);
  }
  sparks(this, tmp0, f);
  if (names_0) {
    names(this, tmp0, f, this.vt_1, _get_sight__bexhrg(this));
    if (moment == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      saved(this, tmp0, f, moment);
    }
  }
  if (ready) {
    wanted(this, tmp0, f, me, time, game.ji_1);
    var _iterator__ex2g4s = game.ii_1.g();
    while (_iterator__ex2g4s.h()) {
      var c = _iterator__ex2g4s.i();
      var tmp2_0 = get_tiles(c.dp_1);
      // Inline function 'nine.web.at' call
      var y = get_tiles(c.ep_1) - 0.5;
      tmp0.save();
      tmp0.translate(tmp2_0, y);
      if (!(1.0 === 1.0)) {
        tmp0.scale(1.0, 1.0);
      }
      seen(this, tmp0);
      tmp0.restore();
    }
  }
  if (!(game == null) && (ready || game.bi_1.equals(Phase_PLAY_getInstance()))) {
    promised(this, tmp0, f, game.ji_1);
  }
  if (ready && me === Runner_BRICK_getInstance().w1_1) {
    var labels = pairs(this, tmp0, f.up_1);
    if (game.zh_1) {
      warning(this, tmp0, f.up_1, labels);
    }
  }
  // Inline function 'kotlin.takeIf' call
  var tmp_3;
  if (!ready) {
    tmp_3 = key;
  } else {
    tmp_3 = null;
  }
  var tmp$ret$15 = tmp_3;
  overhead(this, tmp0, f, me, time, tmp$ret$15);
  if (!(game == null) && game.bi_1.equals(Phase_PLAY_getInstance())) {
    var tmp2_safe_receiver = game.ji_1;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      changes(this, tmp0, f, tmp2_safe_receiver, me);
    }
  }
  if (f.zp_1) {
    finale(this, tmp0, f, time);
  }
  tmp0.restore();
};
protoOf(Stage).gu = function (m, like, x, y, wide) {
  // Inline function 'kotlin.also' call
  var this_0 = canvas(like.canvas.width, like.canvas.height);
  // Inline function 'kotlin.run' call
  var $this$run = pen(this_0);
  // Inline function 'nine.web.at' call
  $this$run.save();
  $this$run.translate(x, y);
  if (!(wide === 1.0)) {
    $this$run.scale(wide, wide);
  }
  roofs(this, $this$run, m);
  $this$run.restore();
  // Inline function 'kotlin.js.asDynamic' call
  $this$run.globalCompositeOperation = 'source-atop';
  $this$run.fillStyle = 'rgba(26,24,92,.68)';
  $this$run.fillRect(0.0, 0.0, $this$run.canvas.width, $this$run.canvas.height);
  return this_0;
};
protoOf(Stage).bu = function (on, x, y, wide, f, trails, live) {
  // Inline function 'nine.web.at' call
  on.save();
  on.translate(x, y);
  if (!(wide === 1.0)) {
    on.scale(wide, wide);
  }
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  on.lineCap = 'round';
  // Inline function 'org.w3c.dom.ROUND' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  on.lineJoin = 'round';
  var time = f.vp_1 / 60;
  if (live) {
    ground(this, on, f, -1, time);
  } else {
    bridges(this, on, f);
  }
  var iterator = f.up_1.gb_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    if (f.xp_1[i] >= 0) {
      glow(this, on, get_tiles(l.qb_1), get_tiles(l.rb_1), 2.1);
    }
  }
  var iterator_0 = trails.g();
  var index_0 = 0;
  while (iterator_0.h()) {
    var who = index_0;
    index_0 = index_0 + 1 | 0;
    var trail = iterator_0.i();
    var _iterator__ex2g4s = listOf_0([new Triple(get_TINTS().j(who), 0.62, 0.28), new Triple(get_TINTS().j(who), 0.3, 0.95), new Triple('#fff', 0.1, 0.95)]).g();
    while (_iterator__ex2g4s.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.i();
      var color = _destruct__k2r9zo.y7();
      var width = _destruct__k2r9zo.z7();
      var alpha = _destruct__k2r9zo.na();
      on.globalAlpha = alpha;
      // Inline function 'nine.web.line' call
      on.strokeStyle = color;
      on.lineWidth = width;
      on.beginPath();
      var _iterator__ex2g4s_0 = trail.g();
      while (_iterator__ex2g4s_0.h()) {
        var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.i();
        var px = _destruct__k2r9zo_0.y7();
        var py = _destruct__k2r9zo_0.z7();
        on.lineTo(get_tiles(px), get_tiles(py));
      }
      on.stroke();
    }
    on.globalAlpha = 1.0;
  }
  standing(this, on, f, live ? time : 0.0);
  if (live) {
    fogs(this, on, f, time);
    names(this, on, f, 0.0);
  }
  on.restore();
  return Unit_instance;
};
function get_tiles(_this__u8e3s4) {
  _init_properties_Stage_kt__8urlv8();
  return _this__u8e3s4 / 1024;
}
var properties_initialized_Stage_kt_rn3lym;
function _init_properties_Stage_kt__8urlv8() {
  if (!properties_initialized_Stage_kt_rn3lym) {
    properties_initialized_Stage_kt_rn3lym = true;
    ROOFS = listOf_0([to('#e3e6ee', '#8e97b5'), to('#f9ecd2', '#e0795a'), to('#e4f1e2', '#3f9a94'), to('#f7dfd2', '#d99a3d'), to('#e9e4f5', '#8a7cc2'), to('#dceef3', '#c96a7c')]);
  }
}
function Store() {
  Store_instance = this;
  this.om_1 = HashMap_init_$Create$();
}
protoOf(Store).qm = function (key) {
  var tmp0_elvis_lhs = this.om_1.s1(key);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    var tmp_0;
    try {
      tmp_0 = window.localStorage.getItem(key);
    } catch ($p) {
      var tmp_1;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_1 = null;
      } else {
        throw $p;
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(Store).an = function (key, value) {
  this.pm(key, value);
};
protoOf(Store).pm = function (key, value) {
  var tmp;
  try {
    this.om_1.p3(key);
    if (value == null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
    tmp = true;
  } catch ($p) {
    var tmp_0;
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      if (!(value == null)) {
        // Inline function 'kotlin.collections.set' call
        this.om_1.o3(key, value);
      }
      tmp_0 = false;
    } else {
      throw $p;
    }
    tmp = tmp_0;
  }
  return tmp;
};
var Store_instance;
function Store_getInstance() {
  if (Store_instance == null)
    new Store();
  return Store_instance;
}
function get_ninth(_this__u8e3s4) {
  return _this__u8e3s4.zd_1.equals(Kind_LAST_getInstance()) && _this__u8e3s4.fe_1 === 9;
}
function climax(_this__u8e3s4) {
  // Inline function 'kotlin.collections.find' call
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (get_ninth(element)) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  var tmp0_elvis_lhs = tmp$ret$1;
  return tmp0_elvis_lhs == null ? firstOrNull(_this__u8e3s4) : tmp0_elvis_lhs;
}
function boast(_this__u8e3s4) {
  var tmp;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp_0;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp_0 = _this__u8e3s4.l();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (get_ninth(element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  if (tmp$ret$0) {
    // Inline function 'kotlin.collections.find' call
    var tmp$ret$3;
    $l$block_1: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_0 = _this__u8e3s4.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        if (element_0.zd_1.equals(Kind_RESCUE_getInstance())) {
          tmp$ret$3 = element_0;
          break $l$block_1;
        }
      }
      tmp$ret$3 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$3;
    tmp = tmp0_elvis_lhs == null ? climax(_this__u8e3s4) : tmp0_elvis_lhs;
  } else {
    tmp = firstOrNull(_this__u8e3s4);
  }
  return tmp;
}
function told(_this__u8e3s4) {
  var hero = get_entries().j(_this__u8e3s4.ae_1);
  if (_this__u8e3s4.zd_1.equals(Kind_LAST_getInstance()))
    return get_ninth(_this__u8e3s4) ? hero.pf_1 + ' lit the ninth with ' + seconds(539 - _this__u8e3s4.ce_1 | 0) + '\xA0s left' : hero.pf_1 + ' lit lantern number ' + _this__u8e3s4.fe_1;
  // Inline function 'kotlin.collections.map' call
  var this_0 = _this__u8e3s4.be_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = get_entries().j(item).pf_1;
    destination.f(tmp$ret$2);
  }
  var them = names_0(destination);
  var tmp;
  if (_this__u8e3s4.zd_1.equals(Kind_RESCUE_getInstance())) {
    tmp = _this__u8e3s4.he_1 ? hero.pf_1 + ' lit the ninth and saved ' + them : hero.pf_1 + ' saved ' + them + ' from the owl';
  } else {
    var tmp_0;
    switch (hero.w1_1) {
      case 0:
        tmp_0 = 'Brick held the gate for ' + them;
        break;
      case 1:
        tmp_0 = 'Span\u2019s bridge carried ' + them;
        break;
      case 3:
        tmp_0 = 'Mist\u2019s fog hid ' + them;
        break;
      case 4:
        tmp_0 = 'Jig\u2019s dummy covered ' + them;
        break;
      case 2:
        tmp_0 = 'Bolt made way for ' + them;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    tmp = tmp_0;
  }
  return tmp;
}
function names_0(all) {
  return all.k() === 1 ? all.j(0) : joinToString_0(dropLast(all, 1)) + ' and ' + last_0(all);
}
//region block: post-declaration
protoOf(InternalHashMap).w4 = containsAllEntries;
//endregion
//region block: init
Companion_instance_0 = new Companion_0();
Unit_instance = new Unit();
_stableSortingIsSupported = null;
Companion_instance_3 = new Companion_3();
Companion_instance_5 = new Companion_5();
Companion_instance_6 = new Companion_6();
Companion_instance_7 = new Companion_7();
EmptyIterator_instance = new EmptyIterator();
NaturalOrderComparator_instance = new NaturalOrderComparator();
Companion_instance_10 = new Companion_10();
State_instance = new State();
UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
Companion_instance_11 = new Companion_11();
Companion_instance_12 = new Companion_12();
Text41_instance = new Text41();
Companion_instance_15 = new Companion_15();
Companion_instance_16 = new Companion_16();
Companion_instance_17 = new Companion_17();
Companion_instance_18 = new Companion_18();
Companion_instance_19 = new Companion_19();
Companion_instance_20 = new Companion_20();
Companion_instance_22 = new Companion_22();
Companion_instance_24 = new Companion_24();
Companion_instance_25 = new Companion_25();
Companion_instance_26 = new Companion_26();
//endregion
mainWrapper();

//# sourceMappingURL=nine-seconds-web.mjs.map
