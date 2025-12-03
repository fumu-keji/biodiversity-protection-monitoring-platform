<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_5"
        class="card_5"
        shadow="always"
        title="系统管理"
        headerColor="#000"
        :headerShow="true"
      >
      </card-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <flex-component id="flex_5" ref="flex_5" class="flex_5">
              <image-component
                id="image_1"
                ref="image_1"
                class="image_1"
                fit=""
                src="8293837581582374.png"
              />
              <text-component
                id="text_2"
                ref="text_2"
                class="text_2"
                text="用户总数"
              />
            </flex-component>
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="256"
            />
          </normal-component>
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <flex-component id="flex_6" ref="flex_6" class="flex_6">
              <image-component
                id="image_2"
                ref="image_2"
                class="image_2"
                fit=""
                src="8293837839532070.png"
              />
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="角色数量"
              />
            </flex-component>
            <text-component id="text_5" ref="text_5" class="text_5" text="12" />
          </normal-component>
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <flex-component id="flex_7" ref="flex_7" class="flex_7">
              <image-component
                id="image_3"
                ref="image_3"
                class="image_3"
                fit=""
                src="8293837581582374.png"
              />
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="今日操作"
              />
            </flex-component>
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text="1,842"
            />
          </normal-component>
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <flex-component id="flex_8" ref="flex_8" class="flex_8">
              <image-component
                id="image_4"
                ref="image_4"
                class="image_4"
                fit=""
                src="8293837839532070.png"
              />
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="在线用户"
              />
            </flex-component>
            <text-component id="text_9" ref="text_9" class="text_9" text="89" />
          </normal-component>
        </flex-component>
        <flex-component id="flex_9" ref="flex_9" class="flex_9">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="用户管理"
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
                  prop="username"
                  label="用户名"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="realName"
                  label="姓名"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="role"
                  label="角色"
                  width=""
                  minWidth="120"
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
                <el-table-column
                  prop="lastLogin"
                  label="最后登录"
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
                        buttonText="编辑"
                      />
                      <button-component
                        icon=""
                        type="warning"
                        :style="{ 'margin-left': '10px' }"
                        plain
                        compSize="default"
                        buttonText="重置密码"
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
            title="操作日志"
            headerColor="#000"
            :headerShow="true"
          >
            <div id="search_1" class="search_1 search-render-box">
              <div class="search-item search-item-default">
                <span class="search-label" style="width: 75px"> 操作用户 </span>
                <input-component
                  ref="input_1"
                  id="input_1"
                  class="input_1"
                  placeholder="请输入用户名"
                  style="width: 200px"
                  v-model="modelOption.input_1"
                />
              </div>
              <div class="search-item search-item-default">
                <span class="search-label" style="width: 75px"> 操作类型 </span>
                <select-component
                  ref="select_1"
                  id="select_1"
                  class="select_1"
                  style="width: 200px"
                  placeholder="请选择类型"
                  :compReadonly="false"
                  v-model="modelOption.select_1"
                  :optionItem="select1OptionItemsList"
                />
              </div>
              <div class="search-item search-item-default">
                <span class="search-label" style="width: 75px"> 时间范围 </span>
                <date-range-picker-component
                  ref="date_range_picker_1"
                  id="date_range_picker_1"
                  class="date_range_picker_1"
                  style="width: 300px"
                  :editable="true"
                  v-model:value="modelOption.date_range_picker_1"
                />
              </div>
              <div class="search-button-box default">
                <button-component
                  compSize="default"
                  type="primary"
                  icon="Search"
                  buttonText="查询"
                />
                <button-component
                  :plain="true"
                  compSize="default"
                  type="default"
                  icon="Refresh"
                  buttonText="重置"
                />
              </div>
            </div>
            <!-- 高级表格 -->
            <div id="table_2" class="table_2 table-render-box">
              <el-table
                class="custom-table-default"
                highlight-current-row
                :data="table2List"
                :tooltip-options="{
                  'popper-class':
                    'custom-table-tool-tips-default table-tool-tips',
                }"
                :style="{ '--lineHeight': '23px' }"
                @select="table2Select"
                @select-all="table2SelectAll"
                :stripe="true"
                :border="true"
                max-height="300"
              >
                <!-- 表格列 -->
                <el-table-column
                  prop="user"
                  label="操作用户"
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
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="description"
                  label="操作描述"
                  width=""
                  minWidth="200"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="ip"
                  label="IP地址"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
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
                  prop="result"
                  label="结果"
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
                      :configObject="table2CustomData.result.configData"
                      :filterArray="table2CustomData.result.filterData"
                      :columnValue="scope.row.result"
                    />
                  </template>
                </el-table-column>
              </el-table>
              <el-pagination
                background
                :popper-class="$setPopperClass('default')"
                layout="total, sizes, prev, pager, next, jumper"
                class="custom-pagination-default"
                :total="table2Total"
                v-model:page-size="table2PageSize"
                :page-sizes="[10, 20, 50, 100]"
                v-model:current-page="table2PageNumber"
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
import mixin from "./systemManage";
import mixinConfig from "./systemManageConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "systemManage",
  components: {},
  data() {
    return {
      modelOption: {
        input_1: "",
        select_1: "",
        date_range_picker_1: "",
      },
      table2List: [
        {
          ip: "192.168.1.100",
          description: "用户登录系统",
          result: "success",
          action: "登录",
          time: "2024-01-15 09:30:00",
          id: "uoWdKg",
          user: "admin",
        },
        {
          ip: "192.168.1.101",
          description: "新增监测数据",
          result: "success",
          action: "新增",
          time: "2024-01-15 10:15:00",
          id: "NTpdyQ",
          user: "researcher01",
        },
        {
          ip: "192.168.1.102",
          description: "更新巡护记录",
          result: "success",
          action: "编辑",
          time: "2024-01-15 11:20:00",
          id: "XShefR",
          user: "ranger01",
        },
        {
          ip: "192.168.1.103",
          description: "删除过期数据",
          result: "fail",
          action: "删除",
          time: "2024-01-15 14:30:00",
          id: "lKhsLy",
          user: "analyst01",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 10,
      table2Total: 4,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      table2CustomData: {
        result: {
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
              value: "success",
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
              value: "fail",
            },
          ],
        },
      },
      table1List: [
        {
          lastLogin: "2024-01-15 09:30:00",
          role: "系统管理员",
          realName: "系统管理员",
          id: "vqFbjx",
          username: "admin",
          status: "active",
        },
        {
          lastLogin: "2024-01-15 10:15:00",
          role: "研究员",
          realName: "张三",
          id: "IUfkam",
          username: "researcher01",
          status: "active",
        },
        {
          lastLogin: "2024-01-15 08:45:00",
          role: "护林员",
          realName: "李四",
          id: "yruYCI",
          username: "ranger01",
          status: "active",
        },
        {
          lastLogin: "2024-01-14 16:20:00",
          role: "数据分析师",
          realName: "王五",
          id: "Ffyhkp",
          username: "analyst01",
          status: "inactive",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 4,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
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
              tagName: "启用",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "active",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "禁用",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "inactive",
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

    table2Select(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2SelectAll(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2Mounted() {},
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
      .flex_4 {
        margin: 0px 0px 20px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 20px;
        width: 100%;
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
          .flex_5 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .image_1 {
              margin-right: 10px;
              width: 40px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .text_3 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_3 {
          padding: 20px;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          box-sizing: border-box;
          height: 120px;
          .flex_6 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .image_2 {
              margin-right: 10px;
              width: 40px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .text_5 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_4 {
          padding: 20px;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          box-sizing: border-box;
          height: 120px;
          .flex_7 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .image_3 {
              margin-right: 10px;
              width: 40px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .text_7 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_5 {
          padding: 20px;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          box-sizing: border-box;
          height: 120px;
          .flex_8 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .image_4 {
              margin-right: 10px;
              width: 40px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .text_9 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_9 {
        flex-wrap: nowrap;
        flex-direction: column;
        flex: 1;
        display: flex;
        gap: 20px;
        width: 100%;
        box-sizing: border-box;
        justify-content: flex-start;
        .card_1 {
          width: 100%;
          box-sizing: border-box;
          .table_1 {
            width: 100%;
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
        .card_3 {
          width: 100%;
          box-sizing: border-box;
          .search_1 {
            padding: 15px 15px 0px 0px;
            background-color: #fff;
            margin: 0px 0px 15px 0px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 15px;
            .input_1 {
              box-sizing: border-box;
            }
            .select_1 {
              box-sizing: border-box;
            }
            :deep(.date_range_picker_1) {
              box-sizing: border-box;
            }
          }
          .table_2 {
            width: 100%;
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
      }
    }
  }
}
</style>
