<template>
  <div class="app-container">
    <el-form
      class="formheader"
      :model="queryParams"
      ref="queryForm"
      size="small"
      :inline="true"
      v-show="showSearch"
      label-width="100px"
    >
      <!-- <el-form-item label="标签颜色" prop="tagColor">
        <el-input
          v-model="queryParams.tagColor"
          placeholder="请输入标签颜色"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
      <el-form-item label="标签名称" prop="tagName">
        <el-input
          v-model="queryParams.tagName"
          placeholder="请输入标签名称"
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

    <!-- <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['system:tag:add']"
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
          v-hasPermi="['system:tag:edit']"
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
          v-hasPermi="['system:tag:remove']"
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
          v-hasPermi="['system:tag:export']"
          >导出</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row> -->

    <el-table
      v-loading="loading"
      :data="tagList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="主键" align="center" prop="id" /> -->
      <el-table-column label="标签颜色" align="center" prop="tagColor">
        <template slot-scope="scope">
          <el-tag :style="{ background: scope.row.tagColor }"></el-tag>
        </template>
      </el-table-column>
      <el-table-column label="标签名称" align="center" prop="tagName" />
      <el-table-column label="标签分类" align="center" prop="tagType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.tag_type" :value="scope.row.tagType" />
        </template>
      </el-table-column>
      <el-table-column label="标签分类名称" align="center" prop="typeName" />
      <el-table-column label="标签说明" align="center" prop="tagDesc" />
      <!-- <el-table-column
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
            v-hasPermi="['system:tag:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:tag:remove']"
            >删除</el-button
          >
        </template>
      </el-table-column> -->
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
    <el-button
      class="savebutton"
      size="mini"
      type="primary"
      :disabled="multiple"
      @click="handlesave"
      >保存</el-button
    >

    <!-- 添加或修改数据标签对话框 -->
    <!-- <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="标签颜色" prop="tagColor">
          <el-input v-model="form.tagColor" placeholder="请输入标签颜色" />
          <el-color-picker v-model="form.tagColor"></el-color-picker>
        </el-form-item>
        <el-form-item label="标签名称" prop="tagName">
          <el-input v-model="form.tagName" placeholder="请输入标签名称" />
        </el-form-item>
        <el-form-item label="标签分类" prop="tagType">
          <el-select v-model="form.tagType" placeholder="请选择标签分类">
            <el-option
              v-for="dict in dict.type.tag_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="标签分类名称" prop="typeName">
          <el-input v-model="form.typeName" placeholder="请输入标签分类名称" />
        </el-form-item>
        <el-form-item label="标签说明" prop="tagDesc">
          <el-input v-model="form.tagDesc" placeholder="请输入标签说明" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog> -->
  </div>
</template>

<script>
import { listTag, getTag, delTag, addTag, updateTag } from "@/api/system/tag";

export default {
  name: "Tag",
  dicts: ["tag_type"],
  data() {
    return {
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
      // 数据标签表格数据
      tagList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        // tagColor: null,
        tagName: null,
        // tagType: null,
        // typeName: null,
        // tagDesc: null,
      },
      //标签数组
      tagsdata: [],
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
    };
  },
  props: {
    childCom: {
        type: Boolean,
        default: false
    }
},
  created() {
    this.getList();
  },
  methods: {
    /** 查询数据标签列表 */
    getList() {
      this.loading = true;
      listTag(this.queryParams).then((response) => {
        this.tagList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 保存数据
    handlesave() {
      const saveData = this.ids;
      // console.log(this.saveData);
      //   this.$options.methods.getList.bind(this)();
      this.tagList.forEach((item) => {
        // debugger;
        if (saveData.indexOf(item.tagId) !== -1) {
          this.tagsdata.push(item);
          console.log(this.tagsdata);
        }
      });
      this.$emit('myevent',this.tagsdata)
    },

    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        tagId: null,
        tagColor: null,
        tagName: null,
        tagType: null,
        typeName: null,
        tagDesc: null,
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
      this.ids = selection.map((item) => item.tagId);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    // handleAdd() {
    //   this.reset();
    //   this.open = true;
    //   this.title = "添加数据标签";
    // },
    /** 修改按钮操作 */
    // handleUpdate(row) {
    //   this.reset();
    //   const id = row.id || this.ids;
    //   getTag(id).then((response) => {
    //     this.form = response.data;
    //     this.open = true;
    //     this.title = "修改数据标签";
    //   });
    // },
    /** 提交按钮 */
    // submitForm() {
    //   this.$refs["form"].validate((valid) => {
    //     if (valid) {
    //       if (this.form.id != null) {
    //         updateTag(this.form).then((response) => {
    //           this.$modal.msgSuccess("修改成功");
    //           this.open = false;
    //           this.getList();
    //         });
    //       } else {
    //         addTag(this.form).then((response) => {
    //           this.$modal.msgSuccess("新增成功");
    //           this.open = false;
    //           this.getList();
    //         });
    //       }
    //     }
    //   });
    // },
    /** 删除按钮操作 */
    // handleDelete(row) {
    //   const ids = row.id || this.ids;
    //   this.$modal
    //     .confirm('是否确认删除数据标签编号为"' + ids + '"的数据项？')
    //     .then(function () {
    //       return delTag(ids);
    //     })
    //     .then(() => {
    //       this.getList();
    //       this.$modal.msgSuccess("删除成功");
    //     })
    //     .catch(() => {});
    // },
    /** 导出按钮操作 */
    // handleExport() {
    //   this.download(
    //     "system/tag/export",
    //     {
    //       ...this.queryParams,
    //     },
    //     `tag_${new Date().getTime()}.xlsx`
    //   );
    // },
  },
};
</script>
<style scoped>
::v-deep .cell .el-tag {
  margin-right: 0px;
  width: 30px;
  height: 30px;
}
.formheader {
  height: 50px;
}
::v-deep .el-tag {
  border-color: #ffffff !important;
}
.pagination-container {
  width: 500px !important;
}
.savebutton {
  margin-left: 550px;
}
.pagination-container {
  position: relative;
  height: 0 !important;
  margin-bottom: 10px;
  margin-top: 15px;
  padding: 0px 0px !important;
}
</style>
