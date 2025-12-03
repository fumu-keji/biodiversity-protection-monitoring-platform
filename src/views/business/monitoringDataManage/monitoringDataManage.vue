<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_5"
        class="card_5"
        shadow="always"
        title="监测数据管理"
        headerColor="#000"
        :headerShow="true"
      >
      </card-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="数据源分类"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_2" ref="normal_2" class="normal_2">
              <tree-component
                id="tree_1"
                class="tree_1"
                :optionItem="tree1TreeData"
                hoverBackgroundColor="#e7f1ff"
                color=""
                hoverColor=""
                hoverBorderColor=""
                :defaultExpandAll="true"
              />
            </normal-component>
          </card-component>
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="数据源列表"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <flex-component id="flex_3" ref="flex_3" class="flex_3">
                <normal-component id="normal_4" ref="normal_4" class="normal_4">
                  <text-component
                    id="text_1"
                    ref="text_1"
                    class="text_1"
                    text="遥感影像-卫星01"
                  />
                  <tag-component
                    id="tag_1"
                    ref="tag_1"
                    class="tag_1"
                    type="success"
                    tagText="在线"
                  />
                </normal-component>
                <normal-component id="normal_5" ref="normal_5" class="normal_5">
                  <text-component
                    id="text_2"
                    ref="text_2"
                    class="text_2"
                    text="红外相机-区域A"
                  />
                  <tag-component
                    id="tag_2"
                    ref="tag_2"
                    class="tag_2"
                    type="success"
                    tagText="在线"
                  />
                </normal-component>
                <normal-component id="normal_6" ref="normal_6" class="normal_6">
                  <text-component
                    id="text_3"
                    ref="text_3"
                    class="text_3"
                    text="声纹设备-监测点B"
                  />
                  <tag-component
                    id="tag_3"
                    ref="tag_3"
                    class="tag_3"
                    type="warning"
                    tagText="离线"
                  />
                </normal-component>
              </flex-component>
            </normal-component>
          </card-component>
        </flex-component>
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="数据接入管理"
            />
            <flex-component id="flex_6" ref="flex_6" class="flex_6">
              <button-component
                id="button_1"
                ref="button_1"
                class="button_1"
                icon="Plus"
                buttonText="数据接入"
              />
              <button-component
                id="button_2"
                ref="button_2"
                class="button_2"
                type="success"
                icon="Refresh"
                buttonText="数据清洗"
              />
              <button-component
                id="button_3"
                ref="button_3"
                class="button_3"
                type="warning"
                icon="Check"
                buttonText="质量校验"
              />
            </flex-component>
          </flex-component>
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <normal-component id="normal_8" ref="normal_8" class="normal_8">
              <flex-component id="flex_8" ref="flex_8" class="flex_8">
                <image-component
                  id="image_1"
                  ref="image_1"
                  class="image_1"
                  fit=""
                  src="8293837581582374.png"
                />
                <normal-component id="normal_9" ref="normal_9" class="normal_9">
                  <text-component
                    id="text_6"
                    ref="text_6"
                    class="text_6"
                    text="数据接入"
                  />
                  <text-component
                    id="text_7"
                    ref="text_7"
                    class="text_7"
                    text="1,234"
                  />
                </normal-component>
              </flex-component>
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="今日新增 156 条"
              />
            </normal-component>
            <normal-component id="normal_10" ref="normal_10" class="normal_10">
              <flex-component id="flex_9" ref="flex_9" class="flex_9">
                <image-component
                  id="image_2"
                  ref="image_2"
                  class="image_2"
                  fit=""
                  src="8293837839532070.png"
                />
                <normal-component
                  id="normal_11"
                  ref="normal_11"
                  class="normal_11"
                >
                  <text-component
                    id="text_9"
                    ref="text_9"
                    class="text_9"
                    text="数据清洗"
                  />
                  <text-component
                    id="text_10"
                    ref="text_10"
                    class="text_10"
                    text="98.5%"
                  />
                </normal-component>
              </flex-component>
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="清洗完成率"
              />
            </normal-component>
            <normal-component id="normal_12" ref="normal_12" class="normal_12">
              <flex-component id="flex_10" ref="flex_10" class="flex_10">
                <image-component
                  id="image_3"
                  ref="image_3"
                  class="image_3"
                  fit=""
                  src="8293837581582374.png"
                />
                <normal-component
                  id="normal_13"
                  ref="normal_13"
                  class="normal_13"
                >
                  <text-component
                    id="text_12"
                    ref="text_12"
                    class="text_12"
                    text="质量校验"
                  />
                  <text-component
                    id="text_13"
                    ref="text_13"
                    class="text_13"
                    text="42"
                  />
                </normal-component>
              </flex-component>
              <text-component
                id="text_14"
                ref="text_14"
                class="text_14"
                text="异常数据待处理"
              />
            </normal-component>
          </flex-component>
          <card-component
            id="card_3"
            class="card_3"
            shadow="always"
            title="数据预览"
            headerColor="#000"
            :headerShow="true"
          >
            <flex-component id="flex_11" ref="flex_11" class="flex_11">
              <flex-component id="flex_12" ref="flex_12" class="flex_12">
                <normal-component
                  id="normal_14"
                  ref="normal_14"
                  class="normal_14"
                >
                  <text-component
                    id="text_15"
                    ref="text_15"
                    class="text_15"
                    text="遥感影像预览"
                  />
                  <image-component
                    id="image_4"
                    ref="image_4"
                    class="image_4"
                    src="8308495359148066.png"
                  />
                </normal-component>
              </flex-component>
            </flex-component>
            <template #operateButtonBox>
              <button-component
                plain
                type="primary"
                icon=""
                compSize="default"
                buttonText="下载"
              />
              <button-component
                plain
                type="success"
                icon=""
                compSize="default"
                buttonText="推送分析"
              />
            </template>
          </card-component>
          <card-component
            id="card_4"
            class="card_4"
            shadow="always"
            title="操作日志"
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
                max-height="300"
              >
                <!-- 表格列 -->
                <el-table-column
                  prop="time"
                  label="操作时间"
                  width=""
                  minWidth="150"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="operator"
                  label="操作人"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="action"
                  label="操作类型"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                  <template #default="scope">
                    <component
                      :is="$tableUtils.setTableColumnCompName('tagText')"
                      :style="$tableUtils.setConfigureComponentStyle('center')"
                      :configObject="table1CustomData.action.configData"
                      :filterArray="table1CustomData.action.filterData"
                      :columnValue="scope.row.action"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="dataSource"
                  label="数据源"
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
                      :is="$tableUtils.setTableColumnCompName('tagText')"
                      :style="$tableUtils.setConfigureComponentStyle('center')"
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
                  width="120"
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
        </flex-component>
      </flex-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./monitoringDataManage";
import mixinConfig from "./monitoringDataManageConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "monitoringDataManage",
  components: {},
  data() {
    return {
      modelOption: {},
      table1List: [
        {
          operator: "张三",
          action: "接入",
          time: "2024-01-15 14:30:00",
          id: "BFAzuy",
          dataSource: "遥感影像-卫星01",
          status: "成功",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 1,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        action: {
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
              tagName: "接入",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "接入",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "清洗",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "清洗",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "校验",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "校验",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "推送",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "推送",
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
              tagName: "成功",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "成功",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "失败",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "失败",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "处理中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "处理中",
            },
          ],
        },
      },
      tree1TreeData: [
        {
          children: [
            {
              children: [],
              name: "卫星数据",
              id: "GCHyhn",
            },
            {
              children: [],
              name: "无人机数据",
              id: "UpBmMS",
            },
            {
              children: [],
              name: "航空影像",
              id: "uxNUhA",
            },
          ],
          name: "遥感影像",
          id: "uLsZeH",
        },
        {
          children: [
            {
              children: [],
              name: "监测点A",
              id: "WwSxLa",
            },
            {
              children: [],
              name: "监测点B",
              id: "hJuTzc",
            },
            {
              children: [],
              name: "监测点C",
              id: "PEXpmC",
            },
          ],
          name: "红外相机",
          id: "tAGzSI",
        },
      ],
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
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: 100%;
      .flex_2 {
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        gap: 20px;
        width: 30%;
        box-sizing: border-box;
        justify-content: flex-start;
        .card_1 {
          flex: 1;
          box-sizing: border-box;
          .normal_2 {
            overflow-x: auto;
            box-sizing: border-box;
            overflow-y: auto;
            overflow: auto;
            height: 100%;
            .tree_1 {
              box-sizing: border-box;
            }
          }
        }
        .card_2 {
          flex: 1;
          box-sizing: border-box;
          .normal_3 {
            overflow-x: auto;
            box-sizing: border-box;
            overflow-y: auto;
            overflow: auto;
            height: 100%;
            .flex_3 {
              flex-wrap: nowrap;
              flex-direction: column;
              display: flex;
              gap: 10px;
              box-sizing: border-box;
              justify-content: flex-start;
              .normal_4 {
                border: 1px solid #e4e7ed;
                padding: 10px;
                box-sizing: border-box;
                border-radius: 4px;
                .text_1 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  display: flex;
                }
                .tag_1 {
                  margin: 5px 0px 0px 0px;
                  box-sizing: border-box;
                  margin-top: 5px;
                  display: inline-flex;
                }
              }
              .normal_5 {
                border: 1px solid #e4e7ed;
                padding: 10px;
                box-sizing: border-box;
                border-radius: 4px;
                .text_2 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  display: flex;
                }
                .tag_2 {
                  margin: 5px 0px 0px 0px;
                  box-sizing: border-box;
                  margin-top: 5px;
                  display: inline-flex;
                }
              }
              .normal_6 {
                border: 1px solid #e4e7ed;
                padding: 10px;
                box-sizing: border-box;
                border-radius: 4px;
                .text_3 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  display: flex;
                }
                .tag_3 {
                  margin: 5px 0px 0px 0px;
                  box-sizing: border-box;
                  margin-top: 5px;
                  display: inline-flex;
                }
              }
            }
          }
        }
      }
      .flex_4 {
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        gap: 20px;
        width: 70%;
        box-sizing: border-box;
        justify-content: flex-start;
        .flex_5 {
          padding: 15px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          background: #f8fafc;
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          .text_5 {
            font-size: 18px;
            box-sizing: border-box;
            color: #333333;
            font-weight: bold;
            display: flex;
          }
          .flex_6 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            gap: 10px;
            .button_1 {
              box-sizing: border-box;
              margin-left: 0px;
            }
            .button_2 {
              box-sizing: border-box;
              margin-left: 0px;
            }
            .button_3 {
              box-sizing: border-box;
              margin-left: 0px;
            }
          }
        }
        .flex_7 {
          box-sizing: border-box;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          gap: 20px;
          .normal_8 {
            padding: 20px;
            border-radius: 8px;
            flex: 1;
            background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
            box-sizing: border-box;
            height: 120px;
            .flex_8 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              gap: 10px;
              box-sizing: border-box;
              justify-content: flex-start;
              .image_1 {
                width: 40px;
                box-sizing: border-box;
                height: 40px;
              }
              .normal_9 {
                box-sizing: border-box;
                .text_6 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_7 {
                  font-size: 24px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: block;
                }
              }
            }
            .text_8 {
              margin: 10px 0px 0px 0px;
              color: #909399;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 10px;
            }
          }
          .normal_10 {
            padding: 20px;
            border-radius: 8px;
            flex: 1;
            background: linear-gradient(to bottom, #f4fef2, #e7feee);
            box-sizing: border-box;
            height: 120px;
            .flex_9 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              gap: 10px;
              box-sizing: border-box;
              justify-content: flex-start;
              .image_2 {
                width: 40px;
                box-sizing: border-box;
                height: 40px;
              }
              .normal_11 {
                box-sizing: border-box;
                .text_9 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_10 {
                  font-size: 24px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: block;
                }
              }
            }
            .text_11 {
              margin: 10px 0px 0px 0px;
              color: #909399;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 10px;
            }
          }
          .normal_12 {
            padding: 20px;
            border-radius: 8px;
            flex: 1;
            background: linear-gradient(to bottom, #f6f6ff, #ededff);
            box-sizing: border-box;
            height: 120px;
            .flex_10 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              gap: 10px;
              box-sizing: border-box;
              justify-content: flex-start;
              .image_3 {
                width: 40px;
                box-sizing: border-box;
                height: 40px;
              }
              .normal_13 {
                box-sizing: border-box;
                .text_12 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_13 {
                  font-size: 24px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: block;
                }
              }
            }
            .text_14 {
              margin: 10px 0px 0px 0px;
              color: #909399;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 10px;
            }
          }
        }
        .card_3 {
          flex: 1;
          box-sizing: border-box;
          .flex_11 {
            flex-wrap: nowrap;
            flex-direction: column;
            display: flex;
            gap: 20px;
            box-sizing: border-box;
            justify-content: flex-start;
            height: 100%;
            .flex_12 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              gap: 20px;
              .normal_14 {
                flex: 1;
                box-sizing: border-box;
                .text_15 {
                  margin: 0px 0px 10px 0px;
                  color: #333333;
                  display: flex;
                  font-size: 14px;
                  box-sizing: border-box;
                  margin-bottom: 10px;
                }
                .image_4 {
                  overflow-x: hidden;
                  overflow-y: hidden;
                  border-radius: 4px;
                  width: 100%;
                  box-sizing: border-box;
                  height: 170px;
                }
              }
            }
          }
        }
        .card_4 {
          flex: 1;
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
</style>
