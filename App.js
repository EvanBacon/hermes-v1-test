import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

async function batman() {}


class Bork {
  //Property initializer syntax
  instanceProperty = "bork";
  boundFunction = () => {
    return this.instanceProperty + this.#xValue;
  };
   #xValue = 0;

   #bar = "bar";

  test(obj) {
    console.log(">>", obj, this.#bar);
    return #bar in obj;
  }

  get #x() {
    return this.#xValue;
  }
  set #x(value) {
    this.#xValue = value;
  }

  #clicked() {
    this.#x++;
  }

  //Static class properties
  static staticProperty = "babelIsCool";
  static staticFunction = function() {
    return Bork.staticProperty;
  };
}

class C {
  static #x = 42;
  static y;
  static {
    try {
      this.y = doSomethingWith(this.#x);
    } catch {
      this.y = "unknown";
    }
  }
}

function getHermesVersion() {
  // @ts-expect-error
  const HERMES_RUNTIME = global.HermesInternal?.getRuntimeProperties?.() ?? {};
  const HERMES_VERSION = HERMES_RUNTIME["OSS Release Version"];
  const isStaticHermes = HERMES_RUNTIME["Static Hermes"];

  if (!HERMES_RUNTIME) {
    return null;
  }

  if (isStaticHermes) {
    return `${HERMES_VERSION} (shermes)`;
  }
  return HERMES_VERSION;
}

export default function App({ foo,
  renderFoo = () => <Text>Default Foo</Text>,
 }) {
  console.log(foo, Bork, Bork.staticProperty, Bork.staticFunction(), new Bork().boundFunction(), new Bork().test({ '#bar': 1 }));

  var re = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;

console.log('plugin-transform-named-capturing-groups-regex', re.exec("1999-02-29").groups.year);

var string = "foo💩bar";
var match = string.match(/foo(.)bar/u);
console.log('babel-plugin-transform-unicode-regex', match[1]); // 💩

  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <Text>Hermes: {getHermesVersion()}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
