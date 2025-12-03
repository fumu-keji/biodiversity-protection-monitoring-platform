<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_5"
        class="card_5"
        shadow="always"
        title="预警分析"
        headerColor="#000"
        :headerShow="true"
      >
      </card-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="预警规则配置"
          headerColor="#000"
          :headerShow="true"
        >
          <!-- 表单组件 -->
          <web-form-component
            id="form_1"
            class="form_1 form-render-box"
            ref="form_1"
            :modelOption="modelOption"
          >
            <template v-slot="{ formDisabled, formReadonly }">
              <web-form-item-component
                ref="input_1"
                id="input_1"
                class="input_1"
                label-width="140px"
                label="规则名称"
                prop="input_1"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请输入规则名称',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <input-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入规则名称"
                    v-model="modelOption.input_1"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="select_1"
                id="select_1"
                class="select_1"
                label-width="140px"
                label="触发条件"
                prop="select_1"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请选择触发条件',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <select-component
                    style="width: 100%"
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请选择触发条件"
                    :compReadonly="false"
                    v-model="modelOption.select_1"
                    :optionItem="select1OptionItemsList"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="select_2"
                id="select_2"
                class="select_2"
                label-width="140px"
                label="风险等级"
                prop="select_2"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请选择风险等级',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <select-component
                    style="width: 100%"
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请选择风险等级"
                    :compReadonly="false"
                    v-model="modelOption.select_2"
                    :optionItem="select2OptionItemsList"
                  />
                </template>
              </web-form-item-component>
            </template>
          </web-form-component>
          <template #operateButtonBox>
            <button-component
              type="primary"
              icon=""
              compSize="default"
              buttonText="新增规则"
            />
          </template>
        </card-component>
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="预警事件列表"
            headerColor="#000"
            :headerShow="true"
          >
            <!-- 高级表格 -->
            <div id="table_1" class="table_1 table-render-box">
              <el-table
                class="custom-table-default"
                highlight-current-row
                :data="table1List"
                :tooltip-options="{
                  'popper-class':
                    'custom-table-tool-tips-default table-tool-tips',
                }"
                :style="{ '--lineHeight': '23px' }"
                @select="table1Select"
                @select-all="table1SelectAll"
                :stripe="true"
                :border="true"
                max-height="400"
              >
                <!-- 表格列 -->
                <el-table-column
                  prop="type"
                  label="预警类型"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="location"
                  label="发生地点"
                  width=""
                  minWidth="150"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="level"
                  label="风险等级"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                  <template #default="scope">
                    <component
                      :is="$tableUtils.setTableColumnCompName('tagText')"
                      :style="$tableUtils.setConfigureComponentStyle('center')"
                      :configObject="table1CustomData.level.configData"
                      :filterArray="table1CustomData.level.filterData"
                      :columnValue="scope.row.level"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="time"
                  label="发现时间"
                  width=""
                  minWidth="150"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <!-- 操作列 -->
                <el-table-column
                  label="操作"
                  type="operateButton"
                  width="222"
                  align="left"
                >
                  <template #default="scope">
                    <div class="operate-box operate-box-left">
                      <button-component
                        icon=""
                        type="primary"
                        :style="{ 'margin-left': '0px' }"
                        plain
                        compSize="default"
                        buttonText="查看详情"
                      />
                      <button-component
                        icon=""
                        type="success"
                        :style="{ 'margin-left': '10px' }"
                        plain
                        compSize="default"
                        buttonText="处置"
                      />
                    </div>
                  </template>
                </el-table-column>
              </el-table>
              <el-pagination
                background
                :popper-class="$setPopperClass('default')"
                layout="total, sizes, prev, pager, next, jumper"
                class="custom-pagination-default"
                :total="table1Total"
                v-model:page-size="table1PageSize"
                :page-sizes="[10, 20, 50, 100]"
                v-model:current-page="table1PageNumber"
              >
              </el-pagination>
            </div>
          </card-component>
          <card-component
            id="card_3"
            class="card_3"
            shadow="always"
            title="GIS地图联动"
            headerColor="#000"
            :headerShow="true"
          >
            <map-component
              id="map_1"
              class="map_1"
              ref="map_1"
              :mapAttribute="map1Mapattribute"
              :baseLayer="map1BaseLayer"
            />
          </card-component>
        </flex-component>
      </flex-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./warningAnalysis";
import mixinConfig from "./warningAnalysisConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "warningAnalysis",
  components: {},
  data() {
    return {
      modelOption: {
        input_1: "",
        select_2: "",
        select_1: "",
      },
      map1BaseLayer: {
        terrainNoteUrl:
          "http://t1.tianditu.gov.cn/cta_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseLayerName: "vec",
        terrainBaseUrl:
          "http://t1.tianditu.gov.cn/ter_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorNoteLayerName: "cva",
        imageBaseLayerName: "img",
        imageNoteUrl:
          "http://t1.tianditu.gov.cn/cia_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseUrl:
          "http://t1.tianditu.gov.cn/vec_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        imageNoteLayerName: "cia",
        terrainNoteLayerName: "cta",
        imageBaseUrl:
          "http://t1.tianditu.gov.cn/img_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainBaseLayerName: "ter",
        vectorNoteUrl:
          "http://t1.tianditu.gov.cn/cva_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
      },
      map1Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        defaultZoom: 10,
        baseLayerSource: "mapWorld",
        maxZoom: 22,
        toolBarAttr: {
          area: false,
          length: false,
          draw: false,
          right: 1,
          fullscreen: false,
          top: 5,
          position: false,
        },
        zoomAttr: {
          show: false,
          right: 1,
          top: 60,
        },
        minZoom: 2,
        suffix: "",
        showBaseLayer: true,
        staticImgUrl: "",
        scaleAttr: {
          bottom: 3,
          show: true,
          left: 35,
        },
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        defaultCenterPoint: "114.300894,30.594360",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        projection: "EPSG:4490",
      },
      table1List: [
        {
          level: "high",
          type: "入侵物种扩散",
          location: "北京市朝阳区",
          time: "2024-01-15 09:30",
          id: "pLMgGk",
          status: "pending",
        },
        {
          level: "medium",
          type: "生态红线冲突",
          location: "上海市浦东新区",
          time: "2024-01-15 10:15",
          id: "BcGiAf",
          status: "processing",
        },
        {
          level: "low",
          type: "物种扩散异常",
          location: "广州市天河区",
          time: "2024-01-14 14:20",
          id: "VhBOQT",
          status: "closed",
        },
        {
          level: "high",
          type: "入侵物种扩散",
          location: "深圳市南山区",
          time: "2024-01-14 16:45",
          id: "JsWlwG",
          status: "processing",
        },
        {
          level: "medium",
          type: "生态红线冲突",
          location: "杭州市西湖区",
          time: "2024-01-13 11:30",
          id: "xoIenG",
          status: "pending",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 5,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        level: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "高风险",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "high",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "中风险",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "medium",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "低风险",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "low",
            },
          ],
        },
      },
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {
    table1Select(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1SelectAll(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1Mounted() {},
  },
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .normal_1 {
    padding: 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .card_5 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 55px;
    }
    .flex_1 {
      flex-wrap: nowrap;
      flex-direction: column;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: 100%;
      .card_1 {
        margin: 0px 0px 20px 0px;
        overflow-x: hidden;
        overflow-y: hidden;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 20px;
        height: 230px;
        .form_1 {
          box-sizing: border-box;
          .input_1 {
            width: 50%;
            box-sizing: border-box;
          }
          .select_1 {
            width: 50%;
            box-sizing: border-box;
          }
          .select_2 {
            width: 50%;
            box-sizing: border-box;
          }
        }
      }
      .flex_3 {
        margin: 0px 0px 20px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 20px;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .card_2 {
          flex: 1;
          box-sizing: border-box;
          .table_1 {
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
        .card_3 {
          flex: 1;
          box-sizing: border-box;
          .map_1 {
            width: 100%;
            box-sizing: border-box;
            position: relative;
            height: 400px;
          }
        }
      }
    }
  }
}
</style>
