<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_5"
        class="card_5"
        shadow="always"
        title="决策支持"
        headerColor="#000"
        :headerShow="true"
      >
      </card-component>
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <normal-component id="normal_2" ref="normal_2" class="normal_2">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <flex-component id="flex_6" ref="flex_6" class="flex_6">
                <normal-component id="normal_4" ref="normal_4" class="normal_4">
                  <text-component
                    id="text_2"
                    ref="text_2"
                    class="text_2"
                    text="物种多样性指数"
                  />
                  <text-component
                    id="text_3"
                    ref="text_3"
                    class="text_3"
                    text="85.6"
                  />
                </normal-component>
                <image-component
                  id="image_1"
                  ref="image_1"
                  class="image_1"
                  fit=""
                  src="8293837581582374.png"
                />
              </flex-component>
            </normal-component>
            <normal-component id="normal_5" ref="normal_5" class="normal_5">
              <flex-component id="flex_7" ref="flex_7" class="flex_7">
                <normal-component id="normal_6" ref="normal_6" class="normal_6">
                  <text-component
                    id="text_4"
                    ref="text_4"
                    class="text_4"
                    text="种群恢复率"
                  />
                  <text-component
                    id="text_5"
                    ref="text_5"
                    class="text_5"
                    text="72.3%"
                  />
                </normal-component>
                <image-component
                  id="image_2"
                  ref="image_2"
                  class="image_2"
                  fit=""
                  src="8293837839532070.png"
                />
              </flex-component>
            </normal-component>
            <normal-component id="normal_7" ref="normal_7" class="normal_7">
              <flex-component id="flex_8" ref="flex_8" class="flex_8">
                <normal-component id="normal_8" ref="normal_8" class="normal_8">
                  <text-component
                    id="text_6"
                    ref="text_6"
                    class="text_6"
                    text="生态补偿金额"
                  />
                  <text-component
                    id="text_7"
                    ref="text_7"
                    class="text_7"
                    text="￥2.8M"
                  />
                </normal-component>
                <image-component
                  id="image_3"
                  ref="image_3"
                  class="image_3"
                  fit=""
                  src="8293837581582374.png"
                />
              </flex-component>
            </normal-component>
          </flex-component>
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="指标体系配置"
            headerColor="#000"
            :headerShow="true"
          >
            <flex-component id="flex_9" ref="flex_9" class="flex_9">
              <normal-component id="normal_9" ref="normal_9" class="normal_9">
                <text-component
                  id="text_8"
                  ref="text_8"
                  class="text_8"
                  text="评估周期"
                />
                <select-component
                  ref="select_1"
                  id="select_1"
                  class="select_1"
                  placeholder="请选择评估周期"
                  :compReadonly="false"
                  v-model="modelOption.select_1"
                  :optionItem="select1OptionItemsList"
                />
              </normal-component>
              <normal-component
                id="normal_10"
                ref="normal_10"
                class="normal_10"
              >
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="评估区域"
                />
                <select-component
                  ref="select_2"
                  id="select_2"
                  class="select_2"
                  placeholder="请选择评估区域"
                  :compReadonly="false"
                  v-model="modelOption.select_2"
                  :optionItem="select2OptionItemsList"
                />
              </normal-component>
              <normal-component
                id="normal_11"
                ref="normal_11"
                class="normal_11"
              >
                <text-component
                  id="text_10"
                  ref="text_10"
                  class="text_10"
                  text="评估指标"
                />
                <checkbox-component
                  ref="checkbox_1"
                  id="checkbox_1"
                  class="checkbox_1"
                  :compReadonly="false"
                  v-model:value="modelOption.checkbox_1"
                  :optionItem="checkbox1OptionItemsList"
                />
              </normal-component>
            </flex-component>
          </card-component>
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <card-component
              id="card_3"
              class="card_3"
              shadow="always"
              title="成效趋势分析"
              headerColor="#000"
              :headerShow="true"
            >
              <custom-1 class="custom_1" />
            </card-component>
            <card-component
              id="card_4"
              class="card_4"
              shadow="always"
              title="指标分布图"
              headerColor="#000"
              :headerShow="true"
            >
              <custom-2 class="custom_2" />
            </card-component>
          </flex-component>
        </normal-component>
      </flex-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./decisionSupport";
import mixinConfig from "./decisionSupportConfig";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "decisionSupport",
  components: {
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        checkbox_1: "",
        select_2: "",
        select_1: "",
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
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .normal_2 {
        margin: 0px 0px 0px 0px;
        box-sizing: border-box;
        flex: 1;
        height: 860px;
        .flex_5 {
          margin: 0px 0px 20px 0px;
          flex-wrap: nowrap;
          display: flex;
          gap: 20px;
          width: 100%;
          box-sizing: border-box;
          margin-bottom: 20px;
          justify-content: flex-start;
          .normal_3 {
            padding: 20px;
            border-radius: 8px;
            flex: 1;
            background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
            box-sizing: border-box;
            height: 120px;
            .flex_6 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .normal_4 {
                box-sizing: border-box;
                .text_2 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_3 {
                  margin: 8px 0px 0px 0px;
                  color: #303133;
                  display: block;
                  box-sizing: border-box;
                  font-size: 24px;
                  font-weight: bold;
                  margin-top: 8px;
                }
              }
              .image_1 {
                width: 48px;
                box-sizing: border-box;
                height: 48px;
              }
            }
          }
          .normal_5 {
            padding: 20px;
            border-radius: 8px;
            flex: 1;
            background: linear-gradient(to bottom, #f4fef2, #e7feee);
            box-sizing: border-box;
            height: 120px;
            .flex_7 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .normal_6 {
                box-sizing: border-box;
                .text_4 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_5 {
                  margin: 8px 0px 0px 0px;
                  color: #303133;
                  display: block;
                  box-sizing: border-box;
                  font-size: 24px;
                  font-weight: bold;
                  margin-top: 8px;
                }
              }
              .image_2 {
                width: 48px;
                box-sizing: border-box;
                height: 48px;
              }
            }
          }
          .normal_7 {
            padding: 20px;
            border-radius: 8px;
            flex: 1;
            background: linear-gradient(to bottom, #f6f6ff, #ededff);
            box-sizing: border-box;
            height: 120px;
            .flex_8 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .normal_8 {
                box-sizing: border-box;
                .text_6 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_7 {
                  margin: 8px 0px 0px 0px;
                  color: #303133;
                  display: block;
                  box-sizing: border-box;
                  font-size: 24px;
                  font-weight: bold;
                  margin-top: 8px;
                }
              }
              .image_3 {
                width: 48px;
                box-sizing: border-box;
                height: 48px;
              }
            }
          }
        }
        .card_2 {
          margin: 0px 0px 20px 0px;
          overflow-x: hidden;
          overflow-y: hidden;
          border-radius: 8px;
          width: 100%;
          box-sizing: border-box;
          margin-bottom: 20px;
          height: 200px;
          .flex_9 {
            padding: 10px;
            flex-wrap: nowrap;
            display: flex;
            gap: 20px;
            box-sizing: border-box;
            justify-content: flex-start;
            .normal_9 {
              flex: 1;
              box-sizing: border-box;
              .text_8 {
                margin: 0px 0px 8px 0px;
                color: #333333;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 8px;
              }
              .select_1 {
                width: 100%;
                box-sizing: border-box;
              }
            }
            .normal_10 {
              flex: 1;
              box-sizing: border-box;
              .text_9 {
                margin: 0px 0px 8px 0px;
                color: #333333;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 8px;
              }
              .select_2 {
                width: 100%;
                box-sizing: border-box;
              }
            }
            .normal_11 {
              flex: 2;
              box-sizing: border-box;
              .text_10 {
                margin: 0px 0px 8px 0px;
                color: #333333;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 8px;
              }
              .checkbox_1 {
                box-sizing: border-box;
              }
            }
          }
        }
        .flex_10 {
          flex-wrap: nowrap;
          display: flex;
          gap: 20px;
          width: 100%;
          box-sizing: border-box;
          justify-content: flex-start;
          .card_3 {
            overflow-x: hidden;
            overflow-y: hidden;
            border-radius: 8px;
            flex: 1;
            box-sizing: border-box;
            height: 550px;
            .custom_1 {
              width: 100%;
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              height: 430px;
            }
          }
          .card_4 {
            overflow-x: hidden;
            overflow-y: hidden;
            border-radius: 8px;
            flex: 1;
            box-sizing: border-box;
            height: 550px;
            .custom_2 {
              width: 100%;
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              height: 430px;
            }
          }
        }
      }
    }
  }
}
</style>
