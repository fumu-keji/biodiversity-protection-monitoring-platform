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
    color: ["#409EFF", "#67C23A", "#E6A23C", "#F56C6C"],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
      },
    },
    legend: {
      data: ["物种多样性", "种群恢复率", "栖息地质量", "生态系统服务"],
      top: 20,
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: ["2019", "2020", "2021", "2022", "2023", "2024"],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "物种多样性",
        type: "line",
        smooth: true,
        data: [65, 68, 72, 78, 82, 85.6],
      },
      {
        name: "种群恢复率",
        type: "line",
        smooth: true,
        data: [45, 52, 58, 65, 70, 72.3],
      },
      {
        name: "栖息地质量",
        type: "line",
        smooth: true,
        data: [70, 73, 75, 78, 80, 83],
      },
      {
        name: "生态系统服务",
        type: "line",
        smooth: true,
        data: [60, 63, 68, 72, 76, 79],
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
