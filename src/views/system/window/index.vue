<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      size="small"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="窗口名称" prop="windowName">
        <el-input
          v-model="queryParams.windowName"
          placeholder="请输入窗口名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="操作人" prop="usePerson">
        <el-input
          v-model="queryParams.usePerson"
          placeholder="请输入操作人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['system:window:add']"
          >新增</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['system:window:edit']"
          >修改</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['system:window:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:window:export']"
          >导出</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="windowList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="主键" align="center" prop="id" /> -->
      <el-table-column label="手机号" align="center" prop="workNum" />
      <el-table-column label="工号" align="center" prop="wmsNum" />
      <el-table-column label="窗口名称" align="center" prop="windowName" />
      <el-table-column
        label="窗口开始工作时间"
        align="center"
        prop="workStart"
      />
      <el-table-column label="窗口结束工作时间" align="center" prop="workEnd" />
      <el-table-column label="窗口状态" align="center" prop="windowStatus">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.window_status"
            :value="scope.row.windowStatus"
          />
        </template>
      </el-table-column>
      <el-table-column label="窗口开关" align="center" prop="onOff">
        <template slot-scope="scope">
          <el-switch
            v-model="scope.row.onOff"
            active-value="0"
            inactive-value="1"
            @change="handleStatusChange(scope.row)"
          ></el-switch>
        </template>
      </el-table-column>
      <el-table-column label="优先窗口" align="center" prop="isFirst">
        <template slot-scope="scope">
          <el-switch
            v-model="scope.row.isFirst"
            active-value="1"
            inactive-value="0"
            @change="handlefirstStatus(scope.row)"
          ></el-switch>
        </template>
      </el-table-column>
      <el-table-column label="操作人" align="center" prop="usePerson" />
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:window:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:window:remove']"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改审单窗口对话框 -->
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="500px"
      append-to-body
      :close-on-click-modal="false"
    >
      <el-form ref="form" :model="form" :rules="rules" label-width="105px">
        <el-form-item label="手机号" prop="workNum">
          <el-input v-model="form.workNum" placeholder="请输入账号" />
        </el-form-item>
        <el-form-item label="工号" prop="wmsNum">
          <el-input v-model="form.wmsNum" placeholder="请输入工号" />
        </el-form-item>
        <el-form-item label="窗口名称" prop="windowName">
          <el-input v-model="form.windowName" placeholder="请输入窗口名称" />
        </el-form-item>
        <el-form-item label="窗口工作时间">
          <el-time-picker
            is-range
            v-model="workTime"
            format="HH:mm:ss"
            value-format="HH:mm:ss"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            placeholder="选择时间范围"
          >
          </el-time-picker>
        </el-form-item>
        <el-form-item label="窗口状态" prop="windowStatus">
          <el-select v-model="form.windowStatus" placeholder="请选择窗口状态">
            <el-option
              v-for="dict in dict.type.window_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="操作人" prop="usePerson">
          <el-input v-model="form.usePerson" placeholder="请输入操作人" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  listWindow,
  getWindow,
  delWindow,
  addWindow,
  updateWindow,
} from "@/api/system/window";

export default {
  name: "Window",
  dicts: ["window_status"],
  data() {
    return {
      // 工作时间选择
      // value1: [new Date(2016, 9, 10, 8, 40), new Date(2016, 9, 10, 9, 40)],
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 审单窗口表格数据
      windowList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        windowName: null,
        usePerson: null,
      },
      // workTime: "",
      workTime: ["", ""],
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
    };
  },
  created() {
    this.getList();
  },
  methods: {
    // 窗口开关
    handleStatusChange(row) {
      let text = row.onOff === "0" ? "启用" : "禁用";
      this.$modal
        .confirm(`确认要"${text}${row.windowName}"吗？`)
        .then(function () {
          return updateWindow({ id: row.id, onOff: row.onOff });
        })
        .then(() => {
          this.$modal.msgSuccess(text + "成功");
        })
        .catch(function () {
          row.onOff = row.onOff === "0" ? "1" : "0";
        });
    },
    // 是否优先窗口
    handlefirstStatus(row) {
      let text = row.isFirst === "1" ? "设置优先权" : "取消优先权";
      this.$modal
        .confirm(`确认为"${row.windowName}${text}"吗？`)
        .then(function () {
          return updateWindow({ id: row.id, isFirst: row.isFirst });
        })
        .then(() => {
          this.$modal.msgSuccess(text + "成功");
        })
        .catch(function () {
          row.isFirst = row.isFirst === "1" ? "0" : "1";
        });
    },
    /** 查询审单窗口列表 */
    getList() {
      this.loading = true;
      listWindow(this.queryParams).then((response) => {
        this.windowList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        workNum: null,
        wmsNum:null,
        windowName: null,
        // workTime: null,
        windowStatus: null,
        usePerson: null,
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加审单窗口";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getWindow(id).then((response) => {
        this.form = response.data;
        // this.workTime[0]=response.data.workStart;
        // this.workTime[1]=response.data.workEnd;
        this.$set(this.workTime, 0, response.data.workStart);
        this.$set(this.workTime, 1, response.data.workEnd);
        this.open = true;
        this.title = "修改审单窗口";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            this.$set(this.form, "workStart", this.workTime[0]);
            this.$set(this.form, "workEnd", this.workTime[1]);
            // this.form.workStart = this.workTime[0];
            // this.form.workEnd = this.workTime[1];
            console.log(1345, this.form);
            updateWindow(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            this.$set(this.form, "workStart", this.workTime[0]);
            this.$set(this.form, "workEnd", this.workTime[1]);
            // this.form.workStart = this.workTime[0];
            // this.form.workEnd = this.workTime[1];
            console.log(this.form);
            addWindow(this.form).then((response) => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal
        .confirm('是否确认删除审单窗口编号为"' + ids + '"的数据项？')
        .then(function () {
          return delWindow(ids);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "system/window/export",
        {
          ...this.queryParams,
        },
        `window_${new Date().getTime()}.xlsx`
      );
    },
  },
};
</script>
<style scoped>
.el-select {
  width: 100%;
}
</style>
