// main.ts
import { Webview } from "https://deno.land/x/webview@0.9.0/mod.ts";
import * as DADOS from "./dados.ts";

const webview = new Webview(true); // true = debug console

// expõe sua função pro front
webview.bind("getDataByLogin", async () => {
 
});

// carrega seu front local
const url = `file://${Deno.cwd()}/front/index.html`;
webview.navigate(url);

webview.run();
