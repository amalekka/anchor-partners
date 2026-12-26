import type { Address } from "viem";
import { Handshake } from "lucide-react";
import { AnchorPartnersc525Abi, AnchorPartnersc525Address } from "../contracts";
import { chain, publicClient } from "../lib/chain";
import { DAY, G, P, T, gd, none, same, who, type Ctx, type Product, type View } from "../studio/kit";

const address = AnchorPartnersc525Address[chain.id];
const load = (user: Address, at: bigint) => publicClient.readContract({ address: address!, abi: AnchorPartnersc525Abi, functionName: "look", args: [user, at], authorizationList: undefined });
type Data = Awaited<ReturnType<typeof load>>;
const NOBODY = "0x" + "0".repeat(40) as Address;
const sample: Data = { time: T, pages: 1n, duos: 16n, shared: G(48200), mine: { id: 9n, name: "Ada and Bola Braids", one: P(1), two: P(2), pot: G(6400), spent: G(3100), state: 2, closing: NOBODY, closingAt: 0n }, asks: [{ id: 4n, duo: 9n, by: P(2), what: "New clips and combs", amount: G(900), state: 0 }, { id: 3n, duo: 9n, by: P(1), what: "Flyers", amount: G(600), state: 1 }], open: [] };

function view({ d, me, now }: Ctx<Data>): View {
  const duo = d.mine.id ? d.mine : undefined, starter = duo && same(duo.one, me), other = duo && (starter ? duo.two : duo.one), working = duo?.state === 2, waiting = d.asks.find((a) => a.state === 0 && !same(a.by, me)), closing = working && !none(duo.closing), iClose = closing && same(duo.closing, me);
  return {
    scene: <div className="duo" role="group" aria-label={working ? "The pot you share" : "The pot, with a partner still to come"}><b>{duo ? gd(duo.pot) : "0 G$"}<small>in the pot</small></b><span>{duo ? who(duo.one, me) : "You"}</span><span>{duo && !none(duo.two) ? who(duo.two, me) : "Partner to come"}</span></div>,
    stats: [["In your pot", gd(duo?.pot ?? 0n)], ["Agreed spending", gd(duo?.spent ?? 0n)], ["Duos started", String(d.duos)]],
    title: !duo ? "Find your other half" : duo.state === 0 ? "Waiting for a partner" : duo.state === 1 ? (starter ? "Someone wants in" : "Waiting for a yes") : closing ? (iClose ? "You asked to close" : "Your partner wants to close") : waiting ? "Your partner is asking" : duo.name,
    text: !duo ? "Start one, or join a friend’s below." : duo.state === 0 ? "Send the link. When someone asks to join, you decide." : duo.state === 1 ? (starter ? who(duo.two, me) + " asked to join " + duo.name + ". Only say yes to someone you know." : "They’ll see your request on their phone.") : closing ? "The pot is split in half when you both agree." : waiting ? gd(waiting.amount) + " for “" + waiting.what + "”" : "Add to the pot, or ask to spend. Every ask needs a yes from " + who(other!, me) + ".",
    acts: [!duo && { label: "Start a duo", done: "Now send the link", method: "startDuo", fields: [{ key: "name", label: "What are you two called?", kind: "text", hint: "Ada and Bola Braids" }], args: (f) => [f.text("name")] }, duo?.state === 1 && starter && { label: "Yes, that’s my partner", done: "You’re a duo", method: "answerPartner", args: () => [true] }, duo?.state === 1 && starter && { label: "No, I don’t know them", done: "Turned down", method: "answerPartner", args: () => [false] },
      working && waiting && { label: "Yes, pay " + gd(waiting.amount), done: "Paid", method: "answerAsk", args: () => [waiting.id, true] }, working && waiting && { label: "Not this time", done: "Answered", method: "answerAsk", args: () => [waiting.id, false] },
      working && !waiting && !closing && { label: "Add to the pot", done: "In the pot", method: "addMoney", fields: [{ key: "amount", label: "Amount (G$)", kind: "gd", hint: "500" }], args: (f) => [f.gd("amount")], spend: (f) => f.gd("amount") }, working && !waiting && !closing && duo.pot > 0n && { label: "Ask to spend", done: "Your partner will see it", method: "askFor", fields: [{ key: "what", label: "What’s it for?", kind: "text", hint: "New clips" }, { key: "amount", label: "Amount (G$)", kind: "gd", hint: "300" }], args: (f) => [f.text("what"), f.gd("amount")] },
      closing && (!iClose || now >= Number(duo.closingAt) + 30 * DAY) && { label: "Agree and split the pot", done: "Split in half", method: "closeDuo" }, closing && { label: "Keep going", done: "Back to work", method: "keepGoing" }, duo && !closing && { label: working ? "Ask to close the duo" : "Cancel", done: working ? "Your partner will see it" : "Cancelled", method: "closeDuo", say: working ? "Your partner has to agree. The pot is split in half." : undefined }],
    list: { title: duo ? "What you’ve asked for" : "Looking for a partner", empty: duo ? "Nothing yet." : "Nobody’s waiting. Start your own.", cards: duo ? d.asks.map((a) => ({ id: String(a.id), title: a.what, value: gd(a.amount), note: "asked by " + who(a.by, me), tag: ["Waiting", "Paid", "Turned down"][a.state], tone: a.state === 1 ? "good" : a.state ? "warn" : undefined, acts: working && !a.state && !same(a.by, me) ? [{ label: "Yes, pay it", done: "Paid", method: "answerAsk", args: () => [a.id, true] }, { label: "No", done: "Answered", method: "answerAsk", args: () => [a.id, false] }] : [] })) : d.open.map((o) => ({ id: String(o.id), title: o.name, note: "started by " + who(o.one, me), acts: [{ label: "Ask to join", done: "Asked", method: "askToJoin", args: () => [o.id] }] })) },
  };
}

export const product: Product<Data> = { address, abi: AnchorPartnersc525Abi, icon: Handshake, load, sample, view,
  layout: [["pot",["picture","scene","words"]],["deal",["next","extra","stats"]],["asks",["list","how"]]],
  how: [
  "Start a duo and share the link. You choose who you accept.",
  "Either of you can add G$ to the pot.",
  "Ask for money by saying what it’s for. It only moves when your partner says yes.",
  "Done working together? When you both agree to close, the pot is split in half.",
  "If your partner goes quiet for 30 days after you ask to close, you can close it yourself. It’s still split in half."
] };
