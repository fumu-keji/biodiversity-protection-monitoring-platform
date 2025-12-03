<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    color: ["#5470c6", "#91cc75", "#fac858", "#ee6666", "#73c0de"],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    legend: {
      data: ["健康度评分", "植被覆盖度", "水源距离", "人类干扰", "土壤质量"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: [
        "区域A",
        "区域B",
        "区域C",
        "区域D",
        "区域E",
        "区域F",
        "区域G",
        "区域H",
        "区域I",
        "区域J",
        "区域K",
        "区域L",
      ],
    },
    yAxis: {
      type: "value",
      name: "评分",
    },
    series: [
      {
        name: "健康度评分",
        type: "bar",
        data: [85, 78, 92, 65, 88, 73, 81, 69, 77, 84, 79, 86],
      },
      {
        name: "植被覆盖度",
        type: "line",
        data: [75, 82, 88, 60, 85, 70, 78, 65, 72, 80, 75, 82],
      },
      {
        name: "水源距离",
        type: "line",
        data: [90, 75, 85, 70, 80, 78, 82, 72, 78, 85, 80, 88],
      },
      {
        name: "人类干扰",
        type: "line",
        data: [65, 70, 60, 80, 55, 75, 68, 78, 72, 65, 70, 62],
      },
      {
        name: "土壤质量",
        type: "line",
        data: [88, 85, 92, 70, 90, 80, 85, 75, 82, 88, 83, 90],
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
