<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_4"
        class="card_4"
        shadow="always"
        title="物种识别与管理"
        headerColor="#000"
        :headerShow="true"
      >
      </card-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <flex-component id="flex_4" ref="flex_4" class="flex_4">
              <image-component
                id="image_1"
                ref="image_1"
                class="image_1"
                fit=""
                src="8293837581582374.png"
              />
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
                <text-component
                  id="text_2"
                  ref="text_2"
                  class="text_2"
                  text="今日识别任务"
                />
                <text-component
                  id="text_3"
                  ref="text_3"
                  class="text_3"
                  text="156"
                />
              </normal-component>
            </flex-component>
          </normal-component>
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <flex-component id="flex_5" ref="flex_5" class="flex_5">
              <image-component
                id="image_2"
                ref="image_2"
                class="image_2"
                fit=""
                src="8293837839532070.png"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_4"
                  ref="text_4"
                  class="text_4"
                  text="物种库总数"
                />
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="2,847"
                />
              </normal-component>
            </flex-component>
          </normal-component>
          <normal-component id="normal_6" ref="normal_6" class="normal_6">
            <flex-component id="flex_6" ref="flex_6" class="flex_6">
              <image-component
                id="image_3"
                ref="image_3"
                class="image_3"
                fit=""
                src="8293837581582374.png"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_6"
                  ref="text_6"
                  class="text_6"
                  text="识别准确率"
                />
                <text-component
                  id="text_7"
                  ref="text_7"
                  class="text_7"
                  text="94.5%"
                />
              </normal-component>
            </flex-component>
          </normal-component>
          <normal-component id="normal_8" ref="normal_8" class="normal_8">
            <flex-component id="flex_7" ref="flex_7" class="flex_7">
              <image-component
                id="image_4"
                ref="image_4"
                class="image_4"
                fit=""
                src="8293837839532070.png"
              />
              <normal-component id="normal_9" ref="normal_9" class="normal_9">
                <text-component
                  id="text_8"
                  ref="text_8"
                  class="text_8"
                  text="待审核数据"
                />
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="38"
                />
              </normal-component>
            </flex-component>
          </normal-component>
        </flex-component>
        <normal-component id="normal_10" ref="normal_10" class="normal_10">
          <!-- 选项卡 -->
          <el-tabs
            id="tabs_1"
            class="tabs_1 tabs-render-box custom-tabs-default"
            :style="{ '--tabsItemColor': '#303133' }"
            v-model="tabs1ActiveName"
            tab-position="top"
            type="card"
          >
            <el-tab-pane name="Ejgyws" label="识别任务">
              <template v-if="tabs1ActiveName === 'Ejgyws'">
                <normal-component
                  id="normal_11"
                  ref="normal_11"
                  class="normal_11"
                >
                  <card-component
                    id="card_1"
                    class="card_1"
                    shadow="always"
                    title="创建识别任务"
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
                          ref="select_1"
                          id="select_1"
                          class="select_1"
                          label-width="140px"
                          label="数据源"
                          prop="select_1"
                          required
                          :formDisabled="formDisabled"
                          :formReadonly="formReadonly"
                          :rules="[
                            {
                              trigger: ['blur', 'change'],
                              message: '请选择数据源',
                              required: true,
                            },
                          ]"
                        >
                          <template
                            v-slot="{ formItemDisabled, formItemReadonly }"
                          >
                            <select-component
                              style="width: 100%"
                              :formItemReadonly="formItemReadonly"
                              :formItemDisabled="formItemDisabled"
                              placeholder="请选择数据源"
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
                          label="识别模型"
                          prop="select_2"
                          required
                          :formDisabled="formDisabled"
                          :formReadonly="formReadonly"
                          :rules="[
                            {
                              trigger: ['blur', 'change'],
                              message: '请选择识别模型',
                              required: true,
                            },
                          ]"
                        >
                          <template
                            v-slot="{ formItemDisabled, formItemReadonly }"
                          >
                            <select-component
                              style="width: 100%"
                              :formItemReadonly="formItemReadonly"
                              :formItemDisabled="formItemDisabled"
                              placeholder="请选择识别模型"
                              :compReadonly="false"
                              v-model="modelOption.select_2"
                              :optionItem="select2OptionItemsList"
                            />
                          </template>
                        </web-form-item-component>
                        <web-form-item-component
                          ref="input_1"
                          id="input_1"
                          class="input_1"
                          label-width="140px"
                          label="置信度阈值"
                          prop="input_1"
                          :formDisabled="formDisabled"
                          :formReadonly="formReadonly"
                        >
                          <template
                            v-slot="{ formItemDisabled, formItemReadonly }"
                          >
                            <input-component
                              :formItemReadonly="formItemReadonly"
                              :formItemDisabled="formItemDisabled"
                              placeholder="请输入置信度阈值(0-1)"
                              v-model="modelOption.input_1"
                            />
                          </template>
                        </web-form-item-component>
                      </template>
                    </web-form-component>
                  </card-component>
                  <card-component
                    id="card_2"
                    class="card_2"
                    shadow="always"
                    title="识别结果列表"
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
                          prop="taskId"
                          label="任务编号"
                          width=""
                          minWidth="120"
                          align="center"
                          :fixed="false"
                          :show-overflow-tooltip="true"
                        >
                        </el-table-column>
                        <el-table-column
                          prop="species"
                          label="识别物种"
                          width=""
                          minWidth="150"
                          align="center"
                          :fixed="false"
                          :show-overflow-tooltip="true"
                        >
                        </el-table-column>
                        <el-table-column
                          prop="count"
                          label="数量"
                          width=""
                          minWidth="80"
                          align="center"
                          :fixed="false"
                          :show-overflow-tooltip="true"
                        >
                        </el-table-column>
                        <el-table-column
                          prop="confidence"
                          label="置信度"
                          width=""
                          minWidth="100"
                          align="center"
                          :fixed="false"
                          :show-overflow-tooltip="true"
                        >
                          <template #default="scope">
                            <component
                              :is="
                                $tableUtils.setTableColumnCompName('tagText')
                              "
                              :style="
                                $tableUtils.setConfigureComponentStyle('center')
                              "
                              :configObject="
                                table1CustomData.confidence.configData
                              "
                              :filterArray="
                                table1CustomData.confidence.filterData
                              "
                              :columnValue="scope.row.confidence"
                            />
                          </template>
                        </el-table-column>
                        <el-table-column
                          prop="location"
                          label="地点"
                          width=""
                          minWidth="150"
                          align="center"
                          :fixed="false"
                          :show-overflow-tooltip="true"
                        >
                        </el-table-column>
                        <el-table-column
                          prop="time"
                          label="时间"
                          width=""
                          minWidth="150"
                          align="center"
                          :fixed="false"
                          :show-overflow-tooltip="true"
                        >
                        </el-table-column>
                        <el-table-column
                          prop="status"
                          label="状态"
                          width=""
                          minWidth="100"
                          align="center"
                          :fixed="false"
                          :show-overflow-tooltip="true"
                        >
                          <template #default="scope">
                            <component
                              :is="
                                $tableUtils.setTableColumnCompName('tagText')
                              "
                              :style="
                                $tableUtils.setConfigureComponentStyle('center')
                              "
                              :configObject="table1CustomData.status.configData"
                              :filterArray="table1CustomData.status.filterData"
                              :columnValue="scope.row.status"
                            />
                          </template>
                        </el-table-column>
                        <!-- 操作列 -->
                        <el-table-column
                          label="操作"
                          type="operateButton"
                          width="186"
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
                                buttonText="查看"
                              />
                              <button-component
                                icon=""
                                type="success"
                                :style="{ 'margin-left': '10px' }"
                                plain
                                compSize="default"
                                buttonText="审核"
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
                    <template #operateButtonBox>
                      <button-component
                        type="success"
                        icon=""
                        compSize="default"
                        buttonText="批量审核"
                      />
                    </template>
                  </card-component>
                </normal-component>
              </template>
            </el-tab-pane>
          </el-tabs>
        </normal-component>
      </flex-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./speciesIdentifyManage";
import mixinConfig from "./speciesIdentifyManageConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "speciesIdentifyManage",
  components: {},
  data() {
    return {
      modelOption: {
        input_1: "",
        select_2: "",
        select_1: "",
      },
      tabs1ActiveName: "Ejgyws",
      table1List: [
        {
          confidence: "0.95",
          count: "3",
          species: "大熊猫",
          location: "四川卧龙保护区",
          time: "2024-01-15 14:30",
          id: "YZbyEw",
          taskId: "TASK202401001",
          status: "approved",
        },
        {
          confidence: "0.88",
          count: "5",
          species: "金丝猴",
          location: "陕西秦岭保护区",
          time: "2024-01-15 10:20",
          id: "FrVuHC",
          taskId: "TASK202401002",
          status: "pending",
        },
        {
          confidence: "0.92",
          count: "1",
          species: "华南虎",
          location: "福建武夷山",
          time: "2024-01-14 18:45",
          id: "GgZFEn",
          taskId: "TASK202401003",
          status: "approved",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 3,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        confidence: {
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
              tagName: "高",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "低",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "",
            },
          ],
        },
        status: {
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
              tagName: "已审核",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "approved",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "待审核",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "pending",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "处理中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "processing",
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
    .card_4 {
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
      .flex_3 {
        margin: 0px 0px 20px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 20px;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .normal_2 {
          padding: 20px;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          box-sizing: border-box;
          height: 120px;
          .flex_4 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .image_1 {
              margin-right: 15px;
              width: 40px;
              margin: 0px 15px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .normal_3 {
              box-sizing: border-box;
              .text_2 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_3 {
                margin: 5px 0px 0px 0px;
                color: #303133;
                display: flex;
                box-sizing: border-box;
                font-size: 24px;
                font-weight: bold;
                margin-top: 5px;
              }
            }
          }
        }
        .normal_4 {
          padding: 20px;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          box-sizing: border-box;
          height: 120px;
          .flex_5 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .image_2 {
              margin-right: 15px;
              width: 40px;
              margin: 0px 15px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .normal_5 {
              box-sizing: border-box;
              .text_4 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_5 {
                margin: 5px 0px 0px 0px;
                color: #303133;
                display: flex;
                box-sizing: border-box;
                font-size: 24px;
                font-weight: bold;
                margin-top: 5px;
              }
            }
          }
        }
        .normal_6 {
          padding: 20px;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          box-sizing: border-box;
          height: 120px;
          .flex_6 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .image_3 {
              margin-right: 15px;
              width: 40px;
              margin: 0px 15px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .normal_7 {
              box-sizing: border-box;
              .text_6 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_7 {
                margin: 5px 0px 0px 0px;
                color: #303133;
                display: flex;
                box-sizing: border-box;
                font-size: 24px;
                font-weight: bold;
                margin-top: 5px;
              }
            }
          }
        }
        .normal_8 {
          padding: 20px;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          box-sizing: border-box;
          height: 120px;
          .flex_7 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .image_4 {
              margin-right: 15px;
              width: 40px;
              margin: 0px 15px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .normal_9 {
              box-sizing: border-box;
              .text_8 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_9 {
                margin: 5px 0px 0px 0px;
                color: #303133;
                display: flex;
                box-sizing: border-box;
                font-size: 24px;
                font-weight: bold;
                margin-top: 5px;
              }
            }
          }
        }
      }
      .normal_10 {
        overflow-x: hidden;
        box-sizing: border-box;
        overflow-y: hidden;
        overflow: hidden;
        flex: 1;
        .tabs_1 {
          box-sizing: border-box;
          height: 100%;
          .normal_11 {
            width: 100%;
            padding: 20px;
            box-sizing: border-box;
            height: 100%;
            .card_1 {
              margin: 0px 0px 20px 0px;
              box-sizing: border-box;
              margin-bottom: 20px;
              .form_1 {
                box-sizing: border-box;
                .select_1 {
                  width: 50%;
                  box-sizing: border-box;
                }
                .select_2 {
                  width: 50%;
                  box-sizing: border-box;
                }
                .input_1 {
                  width: 50%;
                  box-sizing: border-box;
                }
              }
            }
            .card_2 {
              box-sizing: border-box;
              .table_1 {
                padding: 0px 0px 0px 0px;
                box-sizing: border-box;
              }
            }
          }
        }
      }
    }
  }
}
</style>
