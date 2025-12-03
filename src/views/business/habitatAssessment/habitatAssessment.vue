<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_5"
        class="card_5"
        shadow="always"
        title="生境评估"
        headerColor="#000"
        :headerShow="true"
      >
      </card-component>
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="评估因子配置"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <!-- 表单组件 -->
            <web-form-component
              id="form_1"
              class="form_1 form-render-box"
              ref="form_1"
              :modelOption="modelOption"
            >
              <template v-slot="{ formDisabled, formReadonly }">
                <web-form-item-component
                  ref="select_1"
                  id="select_1"
                  class="select_1"
                  label-width="130px"
                  label="植被覆盖度"
                  prop="select_1"
                  :formDisabled="formDisabled"
                  :formReadonly="formReadonly"
                >
                  <template v-slot="{ formItemDisabled, formItemReadonly }">
                    <select-component
                      style="width: 100%"
                      :formItemReadonly="formItemReadonly"
                      :formItemDisabled="formItemDisabled"
                      placeholder="请选择权重"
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
                  label-width="130px"
                  label="水源距离"
                  prop="select_2"
                  :formDisabled="formDisabled"
                  :formReadonly="formReadonly"
                >
                  <template v-slot="{ formItemDisabled, formItemReadonly }">
                    <select-component
                      style="width: 100%"
                      :formItemReadonly="formItemReadonly"
                      :formItemDisabled="formItemDisabled"
                      placeholder="请选择权重"
                      :compReadonly="false"
                      v-model="modelOption.select_2"
                      :optionItem="select2OptionItemsList"
                    />
                  </template>
                </web-form-item-component>
                <web-form-item-component
                  ref="select_3"
                  id="select_3"
                  class="select_3"
                  label-width="130px"
                  label="人类干扰指数"
                  prop="select_3"
                  :formDisabled="formDisabled"
                  :formReadonly="formReadonly"
                >
                  <template v-slot="{ formItemDisabled, formItemReadonly }">
                    <select-component
                      style="width: 100%"
                      :formItemReadonly="formItemReadonly"
                      :formItemDisabled="formItemDisabled"
                      placeholder="请选择权重"
                      :compReadonly="false"
                      v-model="modelOption.select_3"
                      :optionItem="select3OptionItemsList"
                    />
                  </template>
                </web-form-item-component>
                <web-form-item-component
                  ref="select_4"
                  id="select_4"
                  class="select_4"
                  label-width="130px"
                  label="土壤质量"
                  prop="select_4"
                  :formDisabled="formDisabled"
                  :formReadonly="formReadonly"
                >
                  <template v-slot="{ formItemDisabled, formItemReadonly }">
                    <select-component
                      style="width: 100%"
                      :formItemReadonly="formItemReadonly"
                      :formItemDisabled="formItemDisabled"
                      placeholder="请选择权重"
                      :compReadonly="false"
                      v-model="modelOption.select_4"
                      :optionItem="select4OptionItemsList"
                    />
                  </template>
                </web-form-item-component>
                <web-form-item-component
                  ref="radio_1"
                  id="radio_1"
                  class="radio_1"
                  label-width="130px"
                  label="评估模型"
                  prop="radio_1"
                  :formDisabled="formDisabled"
                  :formReadonly="formReadonly"
                >
                  <template v-slot="{ formItemDisabled, formItemReadonly }">
                    <radio-component
                      style="width: 100%"
                      :formItemReadonly="formItemReadonly"
                      :formItemDisabled="formItemDisabled"
                      v-model="modelOption.radio_1"
                      :optionItem="radio1OptionItemsList"
                    />
                  </template>
                </web-form-item-component>
              </template>
            </web-form-component>
          </normal-component>
        </card-component>
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="生境健康度分布图"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <map-component
              id="map_1"
              class="map_1"
              ref="map_1"
              :mapAttribute="map1Mapattribute"
              :baseLayer="map1BaseLayer"
            />
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="遥感影像"
            />
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="土地利用"
            />
          </template>
        </card-component>
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <card-component
            id="card_3"
            class="card_3"
            shadow="always"
            title="健康度评分分析"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <custom-1 class="custom_1" />
            </normal-component>
          </card-component>
          <card-component
            id="card_4"
            class="card_4"
            shadow="always"
            title="历史评估报告"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_5" ref="normal_5" class="normal_5">
              <normal-component id="normal_6" ref="normal_6" class="normal_6">
                <flex-component id="flex_5" ref="flex_5" class="flex_5">
                  <text-component
                    id="text_2"
                    ref="text_2"
                    class="text_2"
                    text="2024年第一季度生境评估报告"
                  />
                  <tag-component
                    id="tag_1"
                    ref="tag_1"
                    class="tag_1"
                    type="success"
                    tagText="已完成"
                  />
                </flex-component>
                <text-component
                  id="text_3"
                  ref="text_3"
                  class="text_3"
                  text="评估区域：长江流域 | 生成时间：2024-03-31"
                />
              </normal-component>
              <normal-component id="normal_8" ref="normal_8" class="normal_8">
                <flex-component id="flex_6" ref="flex_6" class="flex_6">
                  <text-component
                    id="text_4"
                    ref="text_4"
                    class="text_4"
                    text="2023年第四季度生境评估报告"
                  />
                  <tag-component
                    id="tag_2"
                    ref="tag_2"
                    class="tag_2"
                    type="success"
                    tagText="已完成"
                  />
                </flex-component>
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="评估区域：黄河流域 | 生成时间：2023-12-31"
                />
              </normal-component>
            </normal-component>
            <template #operateButtonBox>
              <button-component
                plain
                type="primary"
                icon=""
                compSize="default"
                buttonText="查看全部"
              />
            </template>
          </card-component>
        </flex-component>
      </flex-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./habitatAssessment";
import mixinConfig from "./habitatAssessmentConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "habitatAssessment",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        radio_1: "",
        select_4: "",
        select_3: "",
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
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {},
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
    .flex_3 {
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: calc(100% - 60px);
      .card_1 {
        margin-right: 20px;
        margin: 0px 20px 0px 0px;
        border-radius: 8px;
        width: 25%;
        box-sizing: border-box;
        height: 100%;
        .normal_2 {
          overflow-x: auto;
          box-sizing: border-box;
          overflow-y: auto;
          overflow: auto;
          height: 100%;
          .form_1 {
            box-sizing: border-box;
            .select_1 {
              width: 100%;
              box-sizing: border-box;
            }
            .select_2 {
              width: 100%;
              box-sizing: border-box;
            }
            .select_3 {
              width: 100%;
              box-sizing: border-box;
            }
            .select_4 {
              width: 100%;
              box-sizing: border-box;
            }
            .radio_1 {
              width: 100%;
              box-sizing: border-box;
            }
          }
        }
      }
      .card_2 {
        margin-right: 20px;
        margin: 0px 20px 0px 0px;
        border-radius: 8px;
        width: 45%;
        box-sizing: border-box;
        height: 100%;
        .normal_3 {
          box-sizing: border-box;
          height: calc(100% - 55px);
          .map_1 {
            width: 100%;
            box-sizing: border-box;
            position: relative;
            height: 100%;
          }
        }
      }
      .flex_4 {
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        width: 30%;
        box-sizing: border-box;
        justify-content: flex-start;
        height: 100%;
        .card_3 {
          margin: 0px 0px 20px 0px;
          border-radius: 8px;
          width: 100%;
          box-sizing: border-box;
          margin-bottom: 20px;
          height: 50%;
          .normal_4 {
            box-sizing: border-box;
            height: calc(100% - 55px);
            .custom_1 {
              width: 100%;
              box-sizing: border-box;
              height: 100%;
            }
          }
        }
        .card_4 {
          width: 100%;
          box-sizing: border-box;
          border-radius: 8px;
          height: calc(50% - 20px);
          .normal_5 {
            overflow-x: auto;
            box-sizing: border-box;
            overflow-y: auto;
            overflow: auto;
            height: calc(100% - 55px);
            .normal_6 {
              padding: 10px;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_5 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_2 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .tag_1 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
              .text_3 {
                font-size: 12px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
            }
            .normal_8 {
              padding: 10px;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_6 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_4 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .tag_2 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
              .text_5 {
                font-size: 12px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
            }
          }
        }
      }
    }
  }
}
</style>
