<script setup lang="ts">
// A virtual Wasserpest experiment: the learner chooses the lamp distance (or switches the lamp off), counts the
// bubbles of one minute and collects the numbers in a table. The picture is drawn from the logic in
// WasserpestVersuch.ts: one dot per bubble. The table names every value in words and numbers, never by colour alone.
// Not an exercise: it emits no answer. The page has its own questions.
import { computed, ref, useId } from "vue";
import { messen, type Abstand, type Messung } from "./WasserpestVersuch.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  /** The lamp distances in cm, for example [10, 20, 40, 80]. */
  abstaende: number[];
  /** The title above the experiment. */
  titel: string;
  /** The label of the lamp choice. */
  lampeLabel: string;
  /** The label of one distance, with {n}, for example "{n} cm entfernt". */
  abstandText: string;
  /** The label of the choice "lamp off". */
  dunkelText: string;
  /** The label of the button that counts for one minute. */
  zaehlenText: string;
  /** The result sentence with {n}, for example "In einer Minute steigen {n} Bläschen auf." */
  ergebnisText: string;
  /** The message before the first count. */
  startText: string;
  /** The label of the button that empties the table. */
  leerenText: string;
  /** The caption of the table. */
  tabelleText: string;
  /** The heading of the column of lamp distances. */
  spalteAbstand: string;
  /** The heading of the column of bubbles. */
  spalteBlasen: string;
}>();

const gewaehlt = ref<Abstand>(props.abstaende[0] ?? null);
const zeilen = ref<Messung[]>([]);
const letzte = computed(() => zeilen.value[zeilen.value.length - 1]);
const punkte = computed(() => Array.from({ length: Math.min(letzte.value?.blasen ?? 0, 40) }, (_, i) => i));
const id = useId();

function zaehlen() {
  zeilen.value = messen(zeilen.value, gewaehlt.value);
}
function leeren() {
  zeilen.value = [];
}
function abstandName(a: Abstand): string {
  return a === null ? props.dunkelText : props.abstandText.replace("{n}", String(a));
}
function wert(v: string): Abstand {
  return v === "aus" ? null : Number(v);
}
</script>

<template>
  <section class="wasserpest" :aria-labelledby="`${id}-titel`">
    <p :id="`${id}-titel`" class="wasserpest-titel">{{ titel }}</p>
    <fieldset class="wasserpest-wahl">
      <legend>{{ lampeLabel }}</legend>
      <label v-for="a in [...abstaende, null]" :key="a ?? 'aus'" class="wasserpest-option">
        <input
          type="radio"
          :name="`${id}-lampe`"
          :value="a ?? 'aus'"
          :checked="gewaehlt === a"
          @change="(e) => (gewaehlt = wert((e.target as HTMLInputElement).value))"
        />
        <span>{{ abstandName(a) }}</span>
      </label>
    </fieldset>
    <div class="wasserpest-aktionen">
      <button type="button" class="wasserpest-knopf" @click="zaehlen">{{ zaehlenText }}</button>
      <button v-if="zeilen.length" type="button" class="wasserpest-knopf wasserpest-leise" @click="leeren">
        {{ leerenText }}
      </button>
    </div>
    <p class="wasserpest-ergebnis" aria-live="polite">
      {{ letzte ? ergebnisText.replace("{n}", String(letzte.blasen)) : startText }}
    </p>
    <svg v-if="letzte" class="wasserpest-blasen" viewBox="0 0 200 40" aria-hidden="true" focusable="false">
      <circle v-for="i in punkte" :key="i" :cx="6 + (i % 20) * 9.5" :cy="9 + Math.floor(i / 20) * 18" r="3.6" />
    </svg>
    <div v-if="zeilen.length" class="wasserpest-tabelle">
      <table>
        <caption>
          {{
            tabelleText
          }}
        </caption>
        <thead>
          <tr>
            <th scope="col">{{ spalteAbstand }}</th>
            <th scope="col">{{ spalteBlasen }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(z, i) in zeilen" :key="i">
            <td>{{ abstandName(z.abstand) }}</td>
            <td>{{ z.blasen }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.wasserpest {
  margin: 1rem 0;
  max-width: 28rem;
}
.wasserpest-titel {
  font-weight: 600;
  margin: 0 0 0.5rem;
}
.wasserpest-wahl {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  margin: 0 0 0.75rem;
  padding: 0.5rem 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}
.wasserpest-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}
.wasserpest-aktionen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}
.wasserpest-knopf {
  min-height: 44px;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid var(--page-accent);
  background: var(--page-accent);
  color: var(--page-on-accent);
  font: inherit;
  cursor: pointer;
}
.wasserpest-leise {
  background: transparent;
  color: var(--page-text);
  border-color: var(--page-border);
}
.wasserpest-ergebnis {
  margin: 0.25rem 0;
  min-height: 1.5em;
}
.wasserpest-blasen {
  display: block;
  width: 100%;
  max-width: 20rem;
  margin-bottom: 0.5rem;
}
.wasserpest-blasen circle {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.wasserpest-tabelle table {
  border-collapse: collapse;
  width: 100%;
}
.wasserpest-tabelle caption {
  text-align: left;
  font-weight: 600;
  padding-bottom: 0.25rem;
}
.wasserpest-tabelle th,
.wasserpest-tabelle td {
  border: 1px solid var(--page-border);
  padding: 0.35rem 0.6rem;
  text-align: left;
}
</style>
